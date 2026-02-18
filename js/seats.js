// Seat selection system

let selectedSeats = [];
let currentMatchId = null;

// Make functions globally accessible
window.seatClickHandler = function(seatId, matchId) {
  toggleSeat(seatId, matchId, 'seat-container');
};

window.toggleSeat = function(seatId, matchId, containerId) {
  const seats = getSeats(matchId);
  const seatIndex = seats.findIndex(s => s.id === seatId);
  
  if (seatIndex === -1) {
    console.error('Seat not found');
    return;
  }
  
  const seat = seats[seatIndex];
  
  if (seat.status === 'booked') {
    showToast('This seat is already booked', 'error');
    return;
  }
  
  // Toggle selection
  if (seat.status === 'available') {
    seat.status = 'selected';
    if (!selectedSeats.includes(seatId)) {
      selectedSeats.push(seatId);
    }
    showToast('Seat selected ✓', 'success');
  } else if (seat.status === 'selected') {
    seat.status = 'available';
    selectedSeats = selectedSeats.filter(id => id !== seatId);
    showToast('Seat deselected', 'info');
  }
  
  updateSeats(matchId, seats);
  displaySeats(matchId, containerId);
  
  // Update cart display immediately when seat is selected/deselected
  if (window.updateCartDisplay && typeof window.updateCartDisplay === 'function') {
    const match = getMatch(matchId);
    if (match) {
      window.updateCartDisplay(matchId, match.price);
    }
  }
};

window.proceedToPayment = function(matchId) {
  const selected = getSelectedSeats(matchId);
  
  if (selected.length === 0) {
    showToast('Please select at least one seat', 'error');
    return;
  }
  
  // Check if user is logged in
  const currentUser = getCurrentUser();
  if (!currentUser) {
    showToast('Please login or register first', 'error');
    // Ensure modals exist on this page
    ensureAuthModals();
    // Store the intended booking data for after login
    const totalPrice = selected.reduce((sum, seat) => sum + seat.price, 0);
    const bookingData = {
      matchId: matchId,
      seatIds: selected.map(s => s.id),
      totalPrice: totalPrice
    };
    sessionStorage.setItem('pendingBooking', JSON.stringify(bookingData));
    openLoginModal();
    return;
  }
  
  // Store booking data in session
  const totalPrice = selected.reduce((sum, seat) => sum + seat.price, 0);
  const bookingData = {
    matchId: matchId,
    seatIds: selected.map(s => s.id),
    totalPrice: totalPrice
  };
  
  sessionStorage.setItem('pendingBooking', JSON.stringify(bookingData));
  window.location.href = `booking.html?matchId=${matchId}`;
};

function updateSeats(matchId, seatsArray) {
  const seatsData = JSON.parse(localStorage.getItem('seats') || '{}');
  seatsData[matchId] = seatsArray;
  localStorage.setItem('seats', JSON.stringify(seatsData));
}

function displaySeats(matchId, containerId) {
  currentMatchId = matchId;
  const container = document.getElementById(containerId);
  if (!container) return;
  
  const seats = getSeats(matchId);
  const match = getMatch(matchId);
  
  if (!seats || seats.length === 0) {
    container.innerHTML = '<p>No seats available</p>';
    return;
  }
  
  // Group seats by section
  const sections = {};
  seats.forEach(seat => {
    if (!sections[seat.section]) {
      sections[seat.section] = [];
    }
    sections[seat.section].push(seat);
  });
  
  let html = '<div class="seat-sections">';
  
  Object.keys(sections).sort().forEach(section => {
    html += `
      <div class="seat-section">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
          <h4 style="margin: 0;">${section} Section</h4>
          <span class="badge badge-primary">$${sections[section][0].price}</span>
        </div>
        <div class="seat-map">
    `;
    
    sections[section].forEach(seat => {
      const seatClass = `seat seat-${seat.status}`;
      const onClickHandler = seat.status === 'available' ? `seatClickHandler(${seat.id}, ${matchId})` : '';
      const style = seat.status === 'available' ? 'cursor: pointer;' : '';
      
      html += `
        <button class="${seatClass}" onclick="${onClickHandler}" data-seat-id="${seat.id}" 
                style="${style}" title="Row ${seat.row} - Seat ${seat.col}">
          ${seat.row}-${seat.col}
        </button>
      `;
    });
    
    html += `
        </div>
      </div>
    `;
  });
  
  html += '</div>';
  
  container.innerHTML = html;
  
  // Display selected seats summary
  updateSeatSummary(matchId);
}

function seatClickHandler(seatId, matchId) {
  toggleSeat(seatId, matchId, 'seat-container');
}

function updateSeatSummary(matchId) {
  const container = document.getElementById('seat-summary');
  if (!container) return;
  
  const seats = getSeats(matchId);
  const match = getMatch(matchId);
  const selected = seats.filter(s => s.status === 'selected');
  const booked = seats.filter(s => s.status === 'booked');
  const available = seats.filter(s => s.status === 'available');
  
  const totalPrice = selected.reduce((sum, seat) => sum + seat.price, 0);
  
  let html = `
    <div class="seat-summary">
      <h4>Ticket Summary</h4>
      <p><strong>Selected Seats:</strong> ${selected.length}</p>
      <p><strong>Total Price:</strong> ${formatCurrency(totalPrice)}</p>
      <p><strong>Available:</strong> ${available.length} | <strong>Booked:</strong> ${booked.length}</p>
      <div class="seat-legend">
        <div><span class="seat-dot available"></span> Available</div>
        <div><span class="seat-dot selected"></span> Selected</div>
        <div><span class="seat-dot booked"></span> Booked</div>
      </div>
  `;
  
  if (selected.length > 0) {
    const seatNumbers = selected.map(s => {
      const seat = seats.find(s2 => s2.id === s);
      return `Row ${seat.row}-${seat.col}`;
    }).join(', ');
    
    html += `
      <p><strong>Selected:</strong> ${seatNumbers}</p>
      <button onclick="proceedToPayment(${matchId})" class="btn-primary">
        Proceed to Payment
      </button>
    `;
  }
  
  html += '</div>';
  container.innerHTML = html;
}

function clearSelectedSeats(matchId) {
  const seats = getSeats(matchId);
  seats.forEach(seat => {
    if (seat.status === 'selected') {
      seat.status = 'available';
    }
  });
  updateSeats(matchId, seats);
  selectedSeats = [];
}

function getSelectedSeats(matchId) {
  const seats = getSeats(matchId);
  return seats.filter(s => s.status === 'selected');
}

function confirmBooking(matchId) {
  const selected = getSelectedSeats(matchId);
  
  if (selected.length === 0) {
    showToast('Please select at least one seat', 'error');
    return false;
  }
  
  // Mark seats as booked
  const seats = getSeats(matchId);
  selected.forEach(selectedSeat => {
    const seat = seats.find(s => s.id === selectedSeat.id);
    if (seat) {
      seat.status = 'booked';
    }
  });
  updateSeats(matchId, seats);
  
  return true;
}

function proceedToPayment(matchId) {
  const selected = getSelectedSeats(matchId);
  
  if (selected.length === 0) {
    showToast('Please select at least one seat', 'error');
    return;
  }
  
  // Store booking data in session
  const totalPrice = selected.reduce((sum, seat) => sum + seat.price, 0);
  const bookingData = {
    matchId: matchId,
    seatIds: selected.map(s => s.id),
    totalPrice: totalPrice
  };
  
  sessionStorage.setItem('pendingBooking', JSON.stringify(bookingData));
  window.location.href = `booking.html?matchId=${matchId}`;
}

// Advanced Cart Display with Delete Functionality
window.updateCartDisplay = function(matchId, pricePerSeat) {
  const selected = getSelectedSeats(matchId);
  const seats = getSeats(matchId);
  
  // Update stats
  const seatCount = selected.length;
  const subtotal = selected.reduce((sum, seat) => sum + seat.price, 0);
  const tax = subtotal * 0.10;
  const total = subtotal + tax;
  
  document.getElementById('cart-seat-count').textContent = seatCount;
  document.getElementById('cart-subtotal').textContent = `$${subtotal.toFixed(0)}`;
  document.getElementById('cart-subtotal-calc').textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById('cart-tax').textContent = `$${tax.toFixed(2)}`;
  document.getElementById('cart-total').textContent = `$${total.toFixed(2)}`;
  
  // Update proceed button state
  const proceedBtn = document.getElementById('proceed-btn');
  if (seatCount > 0) {
    proceedBtn.disabled = false;
    proceedBtn.style.opacity = '1';
    proceedBtn.style.cursor = 'pointer';
  } else {
    proceedBtn.disabled = true;
    proceedBtn.style.opacity = '0.5';
    proceedBtn.style.cursor = 'not-allowed';
  }
  
  // Build selected seats list
  let seatsHTML = '';
  if (selected.length === 0) {
    seatsHTML = '<p style="color: var(--text-light); margin: 0; text-align: center;">No seats selected</p>';
  } else {
    selected.forEach(seat => {
      seatsHTML += `
        <div class="seat-item">
          <div class="seat-info">
            <div class="seat-name">🪑 Row ${seat.row}-${seat.col}</div>
            <div class="seat-section">${seat.section} • Seat ${seat.col}</div>
          </div>
          <div style="display: flex; align-items: center; gap: 0.5rem;">
            <span class="seat-price">$${seat.price.toFixed(2)}</span>
            <button class="delete-seat-btn" onclick="window.deleteSeatFromCart(${matchId}, ${seat.id})">✕</button>
          </div>
        </div>
      `;
    });
  }
  
  document.getElementById('selected-seats-list').innerHTML = seatsHTML;
};

// Delete seat from cart and update everything
window.deleteSeatFromCart = function(matchId, seatId) {
  const seats = getSeats(matchId);
  const seat = seats.find(s => s.id === seatId);
  
  if (seat) {
    seat.status = 'available';
    updateSeats(matchId, seats);
    selectedSeats = selectedSeats.filter(id => id !== seatId);
    
    // Refresh display
    displaySeats(matchId, 'seat-container');
    
    // Update cart immediately
    const match = getMatch(matchId);
    if (match) {
      window.updateCartDisplay(matchId, match.price);
    }
    
    showToast('Seat removed from cart', 'info');
  }
};

// Initial cart display on page load
window.initializeCart = function(matchId) {
  const match = getMatch(matchId);
  if (match) {
    window.updateCartDisplay(matchId, match.price);
  }
};
