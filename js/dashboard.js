// Dashboard functions

function displayUserDashboard() {
  const currentUser = getCurrentUser();
  const bookings = getBookingsByUser(currentUser.id);
  const container = document.getElementById('bookings-container');

  if (!bookings || bookings.length === 0) {
    container.innerHTML = '<p>No bookings yet. <a href="matches.html">Book a ticket</a></p>';
    return;
  }

  let html = '<table>';
  html += `
    <tr>
      <th>Booking ID</th>
      <th>Match</th>
      <th>Date</th>
      <th>Seats</th>
      <th>Price</th>
      <th>Status</th>
      <th>Actions</th>
    </tr>
  `;

  bookings.forEach(booking => {
    const match = getMatch(booking.matchId);
    
    html += `
      <tr>
        <td>${booking.id.substring(0, 8)}...</td>
        <td>${match.homeTeam} vs ${match.awayTeam}</td>
        <td>${formatDate(match.date)}</td>
        <td>${booking.seatNumbers.join(', ')}</td>
        <td>${formatCurrency(booking.total)}</td>
        <td><span style="color: #28a745; font-weight: 600;">${booking.status}</span></td>
        <td>
          <button onclick="viewQRCode('${booking.id}')" class="btn-small">QR Code</button>
          <button onclick="downloadTicket('${booking.id}')" class="btn-small">Download</button>
          <button onclick="cancelBooking('${booking.id}')" class="btn-small" style="background-color: #dc3545;">Cancel</button>
        </td>
      </tr>
    `;
  });

  html += '</table>';
  container.innerHTML = html;
}

function viewQRCode(bookingId) {
  const booking = getBooking(bookingId);
  
  if (!booking) {
    showToast('Booking not found', 'error');
    return;
  }

  const modal = document.getElementById('qr-modal');
  const container = document.getElementById('qr-container');
  
  if (modal && container) {
    container.innerHTML = `<div id="qr-display"></div>`;
    modal.style.display = 'flex';
    
    // Generate QR code
    if (typeof QRCode !== 'undefined') {
      const qrContent = generateQRContent(booking.id, booking.matchId, booking.seatNumbers.join(','));
      new QRCode(document.getElementById('qr-display'), {
        text: qrContent,
        width: 250,
        height: 250,
        colorDark: '#000000',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.H
      });
    }
  }
}

function closeQRModal() {
  const modal = document.getElementById('qr-modal');
  if (modal) modal.style.display = 'none';
}

function downloadTicket(bookingId) {
  const booking = getBooking(bookingId);
  const match = getMatch(booking.matchId);
  const stadium = getStadium(match.stadiumId);

  let ticketContent = `
World Cup 2026 - Ticket
========================

Booking ID: ${booking.id}
Status: ${booking.status}

MATCH DETAILS
Match: ${match.homeTeam} vs ${match.awayTeam}
Date: ${formatDate(match.date)}
Time: ${formatTime(match.time)}
Stadium: ${stadium.name}, ${stadium.city}

SEATS
${booking.seatNumbers.join(', ')}

PRICE
Total: ${formatCurrency(booking.total)}

Valid Ticket ID: ${booking.id}
Booking Date: ${formatDate(booking.date)}

Please bring this ticket to the stadium.
  `;

  // Create and download file
  const element = document.createElement('a');
  element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(ticketContent));
  element.setAttribute('download', `ticket_${booking.id}.txt`);
  element.style.display = 'none';
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);

  showToast('Ticket downloaded', 'success');
}

function cancelBooking(bookingId) {
  if (!confirm('Are you sure you want to cancel this booking?')) {
    return;
  }

  const booking = getBooking(bookingId);
  
  if (!booking) {
    showToast('Booking not found', 'error');
    return;
  }

  // Release seats
  const seats = getSeats(booking.matchId);
  booking.seatIds.forEach(seatId => {
    const seat = seats.find(s => s.id === seatId);
    if (seat && seat.status === 'booked') {
      seat.status = 'available';
    }
  });
  updateSeats(booking.matchId, seats);

  // Delete booking
  deleteBooking(bookingId);

  showToast('Booking cancelled successfully', 'success');
  
  // Refresh dashboard
  setTimeout(() => {
    location.reload();
  }, 1500);
}
