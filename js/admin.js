// Admin panel functions

function displayAdminStats() {
  const container = document.getElementById('admin-stats');
  const bookings = getBookings();
  const matches = getMatches();
  const stadiums = getStadiums();
  const totalRevenue = calculateTotalRevenue();
  
  // Calculate additional metrics
  const avgRevenuePerMatch = matches.length > 0 ? totalRevenue / matches.length : 0;
  const avgSeatsPerBooking = bookings.length > 0 ? bookings.reduce((sum, b) => sum + b.seatIds.length, 0) / bookings.length : 0;
  
  let html = `
    <div class="stat-card">
      <div class="stat-number">${matches.length}</div>
      <div class="stat-label">Total Matches</div>
    </div>
    <div class="stat-card">
      <div class="stat-number">${stadiums.length}</div>
      <div class="stat-label">Stadiums</div>
    </div>
    <div class="stat-card">
      <div class="stat-number">${bookings.length}</div>
      <div class="stat-label">Total Bookings</div>
    </div>
    <div class="stat-card">
      <div class="stat-number">${formatCurrency(totalRevenue)}</div>
      <div class="stat-label">Total Revenue</div>
    </div>
    <div class="stat-card">
      <div class="stat-number">${formatCurrency(avgRevenuePerMatch)}</div>
      <div class="stat-label">Avg. Revenue/Match</div>
    </div>
    <div class="stat-card">
      <div class="stat-number">${avgSeatsPerBooking.toFixed(1)}</div>
      <div class="stat-label">Avg. Seats/Booking</div>
    </div>
  `;

  container.innerHTML = html;
}

function displayAllBookings() {
  const container = document.getElementById('all-bookings');
  const bookings = getBookings();

  if (bookings.length === 0) {
    container.innerHTML = '<p>No bookings yet</p>';
    return;
  }

  let html = '<table>';
  html += `
    <tr>
      <th>Booking ID</th>
      <th>User ID</th>
      <th>Match</th>
      <th>Seats</th>
      <th>Total</th>
      <th>Date</th>
      <th>Actions</th>
    </tr>
  `;

  bookings.forEach(booking => {
    const match = getMatch(booking.matchId);
    
    html += `
      <tr>
        <td>${booking.id.substring(0, 8)}...</td>
        <td>${booking.userId}</td>
        <td>${match.homeTeam} vs ${match.awayTeam}</td>
        <td>${booking.seatNumbers.join(', ')}</td>
        <td>${formatCurrency(booking.total)}</td>
        <td>${formatDate(booking.date)}</td>
        <td>
          <button onclick="deleteAdminBooking('${booking.id}')" class="btn-small" style="background-color: #dc3545;">Delete</button>
        </td>
      </tr>
    `;
  });

  html += '</table>';
  container.innerHTML = html;
}

function displayAllMatches() {
  const container = document.getElementById('admin-matches');
  const matches = getMatches();

  if (matches.length === 0) {
    container.innerHTML = '<p>No matches</p>';
    return;
  }

  let html = '<table>';
  html += `
    <tr>
      <th>Match</th>
      <th>Date</th>
      <th>Stadium</th>
      <th>Price</th>
      <th>Available Seats</th>
      <th>Actions</th>
    </tr>
  `;

  matches.forEach(match => {
    const stadium = getStadium(match.stadiumId);
    const availableSeats = getAvailableSeatCount(match.id);
    
    html += `
      <tr>
        <td>${match.homeTeam} vs ${match.awayTeam}</td>
        <td>${formatDate(match.date)}</td>
        <td>${stadium ? stadium.name : 'Unknown'}</td>
        <td>${formatCurrency(match.price)}</td>
        <td>${availableSeats}</td>
        <td>
          <button onclick="editMatch(${match.id})" class="btn-small">Edit</button>
          <button onclick="deleteMatch(${match.id})" class="btn-small" style="background-color: #dc3545;">Delete</button>
        </td>
      </tr>
    `;
  });

  html += '</table>';
  container.innerHTML = html;
}

function displayAllStadiums() {
  const container = document.getElementById('admin-stadiums');
  const stadiums = getStadiums();

  if (stadiums.length === 0) {
    container.innerHTML = '<p>No stadiums</p>';
    return;
  }

  let html = '<table>';
  html += `
    <tr>
      <th>Stadium</th>
      <th>City</th>
      <th>Capacity</th>
      <th>Actions</th>
    </tr>
  `;

  stadiums.forEach(stadium => {
    html += `
      <tr>
        <td>${stadium.name}</td>
        <td>${stadium.city}, ${stadium.country}</td>
        <td>${formatNumber(stadium.capacity)}</td>
        <td>
          <button onclick="editStadium(${stadium.id})" class="btn-small">Edit</button>
          <button onclick="deleteStadium(${stadium.id})" class="btn-small" style="background-color: #dc3545;">Delete</button>
        </td>
      </tr>
    `;
  });

  html += '</table>';
  container.innerHTML = html;
}

function handleAddStadium(e) {
  e.preventDefault();
  
  const name = document.getElementById('stadium-name').value;
  const city = document.getElementById('stadium-city').value;
  const country = document.getElementById('stadium-country').value;
  const capacity = parseInt(document.getElementById('stadium-capacity').value);

  const stadium = {
    name: name,
    city: city,
    country: country,
    capacity: capacity,
    image: 'https://via.placeholder.com/400x300?text=' + name.replace(' ', '+')
  };

  addStadium(stadium);
  showToast('Stadium added successfully', 'success');
  document.getElementById('add-stadium-form').reset();
  displayAllStadiums();
}

function handleAddMatch(e) {
  e.preventDefault();
  
  const homeTeam = document.getElementById('home-team').value;
  const awayTeam = document.getElementById('away-team').value;
  const date = document.getElementById('match-date').value;
  const time = document.getElementById('match-time').value;
  const stadiumId = parseInt(document.getElementById('match-stadium').value);
  const price = parseFloat(document.getElementById('match-price').value);

  const match = {
    homeTeam: homeTeam,
    awayTeam: awayTeam,
    date: date,
    time: time,
    stadiumId: stadiumId,
    price: price,
    status: 'upcoming'
  };

  addMatch(match);
  showToast('Match added successfully', 'success');
  document.getElementById('add-match-form').reset();
  displayAllMatches();
  displayAdminStats();
}

function deleteMatch(matchId) {
  if (!confirm('Are you sure you want to delete this match?')) {
    return;
  }

  const matches = getMatches();
  const index = matches.findIndex(m => m.id === matchId);
  
  if (index > -1) {
    matches.splice(index, 1);
    localStorage.setItem('matches', JSON.stringify(matches));
    showToast('Match deleted', 'success');
    displayAllMatches();
    displayAdminStats();
  }
}

function deleteStadium(stadiumId) {
  if (!confirm('Are you sure you want to delete this stadium?')) {
    return;
  }

  const stadiums = getStadiums();
  const index = stadiums.findIndex(s => s.id === stadiumId);
  
  if (index > -1) {
    stadiums.splice(index, 1);
    localStorage.setItem('stadiums', JSON.stringify(stadiums));
    showToast('Stadium deleted', 'success');
    displayAllStadiums();
  }
}

function deleteAdminBooking(bookingId) {
  if (!confirm('Are you sure you want to delete this booking?')) {
    return;
  }

  deleteBooking(bookingId);
  showToast('Booking deleted', 'success');
  displayAllBookings();
  displayAdminStats();
}

function editMatch(matchId) {
  const match = getMatch(matchId);
  alert(`Editing: ${match.homeTeam} vs ${match.awayTeam}\n\nEdit functionality would be implemented here with a modal form.`);
}

function editStadium(stadiumId) {
  const stadium = getStadium(stadiumId);
  alert(`Editing: ${stadium.name}\n\nEdit functionality would be implemented here with a modal form.`);
}
