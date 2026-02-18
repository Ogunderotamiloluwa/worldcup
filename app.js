// Admin panel functions

function displayAdminStats() {
  const bookings = getBookings();
  const matches = getMatches();
  const stadiums = getStadiums();
  const users = getUsers();
  
  const totalRevenue = calculateTotalRevenue();
  const totalBookings = bookings.length;
  const totalMatches = matches.length;
  
  let html = `
    <div class="stat-card">
      <div class="stat-number">${totalRevenue.toLocaleString('en-US', {style: 'currency', currency: 'USD'})}</div>
      <div class="stat-label">Total Revenue</div>
    </div>
    <div class="stat-card">
      <div class="stat-number">${totalBookings}</div>
      <div class="stat-label">Total Bookings</div>
    </div>
    <div class="stat-card">
      <div class="stat-number">${totalMatches}</div>
      <div class="stat-label">Total Matches</div>
    </div>
    <div class="stat-card">
      <div class="stat-number">${stadiums.length}</div>
      <div class="stat-label">Total Stadiums</div>
    </div>
  `;
  
  const container = document.getElementById('admin-stats');
  if (container) container.innerHTML = html;
}

function displayAllBookings() {
  const bookings = getBookings();
  const container = document.getElementById('all-bookings');

  if (!bookings || bookings.length === 0) {
    container.innerHTML = '<p>No bookings yet</p>';
    return;
  }

  let html = '<table>';
  html += `
    <tr>
      <th>Booking ID</th>
      <th>User</th>
      <th>Match</th>
      <th>Seats</th>
      <th>Price</th>
      <th>Date</th>
      <th>Actions</th>
    </tr>
  `;

  bookings.forEach(booking => {
    const user = getUsers().find(u => u.id === booking.userId);
    const match = getMatch(booking.matchId);
    
    html += `
      <tr>
        <td>${booking.id.substring(0, 8)}...</td>
        <td>${user ? user.name : 'Unknown'}</td>
        <td>${match.homeTeam} vs ${match.awayTeam}</td>
        <td>${booking.seatNumbers.join(', ')}</td>
        <td>${formatCurrency(booking.total)}</td>
        <td>${formatDate(booking.date)}</td>
        <td>
          <button onclick="deleteBooking('${booking.id}')" class="btn-small" style="background-color: #FF3B30;">Delete</button>
        </td>
      </tr>
    `;
  });

  html += '</table>';
  container.innerHTML = html;
}

function displayAllMatches() {
  const matches = getMatches();
  const container = document.getElementById('all-matches');

  if (!matches || matches.length === 0) {
    container.innerHTML = '<p>No matches found</p>';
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
        <td>${stadium.name}</td>
        <td>${formatCurrency(match.price)}</td>
        <td>${availableSeats}/200</td>
        <td>
          <button onclick="editMatch(${match.id})" class="btn-small">Edit</button>
          <button onclick="deleteAdminMatch(${match.id})" class="btn-small" style="background-color: #FF3B30;">Delete</button>
        </td>
      </tr>
    `;
  });

  html += '</table>';
  container.innerHTML = html;
}

function displayAllStadiums() {
  const stadiums = getStadiums();
  const container = document.getElementById('all-stadiums');

  if (!stadiums || stadiums.length === 0) {
    container.innerHTML = '<p>No stadiums found</p>';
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
        <td>${stadium.city}</td>
        <td>${formatNumber(stadium.capacity)}</td>
        <td>
          <button onclick="editStadium(${stadium.id})" class="btn-small">Edit</button>
          <button onclick="deleteStadium(${stadium.id})" class="btn-small" style="background-color: #FF3B30;">Delete</button>
        </td>
      </tr>
    `;
  });

  html += '</table>';
  container.innerHTML = html;
}

function addNewMatch(e) {
  e.preventDefault();

  const homeTeam = document.getElementById('home-team').value;
  const awayTeam = document.getElementById('away-team').value;
  const date = document.getElementById('match-date').value;
  const time = document.getElementById('match-time').value;
  const stadiumId = parseInt(document.getElementById('stadium-id').value);
  const price = parseFloat(document.getElementById('match-price').value);

  if (!homeTeam || !awayTeam || !date || !time || !stadiumId || !price) {
    showToast('All fields are required', 'error');
    return;
  }

  const match = {
    homeTeam,
    awayTeam,
    date,
    time,
    stadiumId,
    price,
    status: 'upcoming'
  };

  addMatch(match);
  showToast('Match added successfully', 'success');
  document.getElementById('add-match-form').reset();
  displayAllMatches();
}

function addNewStadium(e) {
  e.preventDefault();

  const name = document.getElementById('stadium-name').value;
  const city = document.getElementById('stadium-city').value;
  const country = document.getElementById('stadium-country').value;
  const capacity = parseInt(document.getElementById('stadium-capacity').value);

  if (!name || !city || !country || !capacity) {
    showToast('All fields are required', 'error');
    return;
  }

  const stadium = {
    name,
    city,
    country,
    capacity,
    image: 'https://via.placeholder.com/400x300?text=' + name.replace(/ /g, '+'),
    location: { lat: 25.3548, lng: 51.5442 }
  };

  addStadium(stadium);
  showToast('Stadium added successfully', 'success');
  document.getElementById('add-stadium-form').reset();
  displayAllStadiums();
}

function deleteAdminMatch(matchId) {
  if (!confirm('Are you sure you want to delete this match?')) return;

  const matches = getMatches();
  const index = matches.findIndex(m => m.id === matchId);
  
  if (index > -1) {
    matches.splice(index, 1);
    localStorage.setItem('matches', JSON.stringify(matches));
    showToast('Match deleted successfully', 'success');
    displayAllMatches();
  }
}

function deleteStadium(stadiumId) {
  if (!confirm('Are you sure you want to delete this stadium?')) return;

  const stadiums = getStadiums();
  const index = stadiums.findIndex(s => s.id === stadiumId);
  
  if (index > -1) {
    stadiums.splice(index, 1);
    localStorage.setItem('stadiums', JSON.stringify(stadiums));
    showToast('Stadium deleted successfully', 'success');
    displayAllStadiums();
  }
}

function populateStadiumSelect() {
  const stadiums = getStadiums();
  const select = document.getElementById('stadium-id');
  
  if (!select) return;

  let html = '<option value="">Select Stadium</option>';
  stadiums.forEach(stadium => {
    html += `<option value="${stadium.id}">${stadium.name}</option>`;
  });
  
  select.innerHTML = html;
}
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    renderFeaturedMatches();
    renderMatchesList();
    renderStadiumsList();
    setupEventListeners();
    checkUserSession();
});

// Check if user is logged in
function checkUserSession() {
    const user = StorageManager.getUser();
    const loginLink = document.querySelector('a[href="login.html"]');
    if (loginLink && user) {
        loginLink.textContent = 'Logout';
        loginLink.href = '#';
        loginLink.onclick = (e) => {
            e.preventDefault();
            StorageManager.logout();
            window.location.href = 'home.html';
        };
    }
}

// Render featured matches on home page
function renderFeaturedMatches() {
    const container = document.getElementById('featured-matches');
    if (!container) return;

    container.innerHTML = MATCHES.slice(0, 3).map(match => `
        <div class="match-card">
            <h3>${match.team1} vs ${match.team2}</h3>
            <p><strong>Date:</strong> <span class="match-date">${new Date(match.date).toLocaleDateString()}</span></p>
            <p><strong>Stadium:</strong> ${match.stadium}</p>
            <p><strong>Capacity:</strong> <span class="capacity">${match.capacity.toLocaleString()}</span></p>
            <button class="btn btn-primary" onclick="openBookingModal(${match.id})">Book Tickets</button>
        </div>
    `).join('');
}

// Render all matches
function renderMatchesList() {
    const container = document.getElementById('matches-list');
    if (!container) return;

    container.innerHTML = MATCHES.map(match => `
        <div class="match-card">
            <h3>${match.team1} vs ${match.team2}</h3>
            <p><strong>Date:</strong> <span class="match-date">${new Date(match.date).toLocaleDateString()}</span></p>
            <p><strong>Stadium:</strong> ${match.stadium}</p>
            <p><strong>Capacity:</strong> <span class="capacity">${match.capacity.toLocaleString()}</span></p>
            <button class="btn btn-primary" onclick="openBookingModal(${match.id})">Book Tickets</button>
        </div>
    `).join('');
}

// Render stadiums
function renderStadiumsList() {
    const container = document.getElementById('stadiums-list');
    if (!container) return;

    container.innerHTML = STADIUMS.map(stadium => `
        <div class="stadium-card">
            <h3>${stadium.name}</h3>
            <p><strong>City:</strong> ${stadium.city}</p>
            <p><strong>Country:</strong> ${stadium.country}</p>
            <p><strong>Capacity:</strong> <span class="capacity">${stadium.capacity.toLocaleString()}</span></p>
        </div>
    `).join('');
}

// Booking modal
function openBookingModal(matchId) {
    const user = StorageManager.getUser();
    if (!user) {
        window.location.href = 'login.html';
        return;
    }

    const modal = document.getElementById('booking-modal');
    if (modal) {
        modal.classList.add('show');
        document.getElementById('email').value = user.email;
        document.getElementById('booking-form').onsubmit = (e) => {
            e.preventDefault();
            handleBooking(matchId);
        };
    }
}

function closeBookingModal() {
    const modal = document.getElementById('booking-modal');
    if (modal) {
        modal.classList.remove('show');
    }
}

function handleBooking(matchId) {
    const match = MATCHES.find(m => m.id === matchId);
    const ticketsCount = parseInt(document.getElementById('tickets-count').value);
    const email = document.getElementById('email').value;

    const booking = {
        matchId,
        team1: match.team1,
        team2: match.team2,
        stadium: match.stadium,
        ticketsCount,
        email,
        date: new Date().toISOString(),
        status: 'confirmed'
    };

    StorageManager.addBooking(booking);
    alert('Booking confirmed! You will receive confirmation at ' + email);
    closeBookingModal();
}

// Setup event listeners
function setupEventListeners() {
    // Close modal when X is clicked
    const closeBtn = document.querySelector('.close');
    if (closeBtn) {
        closeBtn.onclick = closeBookingModal;
    }

    // Close modal when clicking outside
    const modal = document.getElementById('booking-modal');
    if (modal) {
        window.onclick = (e) => {
            if (e.target === modal) {
                closeBookingModal();
            }
        };
    }

    // Login form
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.onsubmit = handleLogin;
    }

    // Signup form
    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.onsubmit = handleSignup;
    }

    // Dashboard
    if (window.location.pathname.includes('dashboard')) {
        loadDashboard();
    }
}

// Handle login
function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (email && password) {
        const user = { email, password, createdAt: new Date().toISOString() };
        StorageManager.setUser(user);
        alert('Login successful!');
        window.location.href = 'dashboard.html';
    }
}

// Handle signup
function handleSignup(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (name && email && password) {
        const user = { name, email, password, createdAt: new Date().toISOString() };
        StorageManager.setUser(user);
        alert('Account created! You are now logged in.');
        window.location.href = 'dashboard.html';
    }
}

// Load dashboard
function loadDashboard() {
    const user = StorageManager.getUser();
    if (!user) {
        window.location.href = 'login.html';
        return;
    }

    // Render profile
    const profileDiv = document.getElementById('user-profile');
    if (profileDiv) {
        profileDiv.innerHTML = `
            <p><strong>Name:</strong> ${user.name || 'User'}</p>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Member Since:</strong> ${new Date(user.createdAt).toLocaleDateString()}</p>
        `;
    }

    // Render bookings
    const bookingsDiv = document.getElementById('user-bookings');
    if (bookingsDiv) {
        const bookings = StorageManager.getBookings();
        if (bookings.length === 0) {
            bookingsDiv.innerHTML = '<p>No bookings yet. <a href="matches.html">Browse matches</a></p>';
        } else {
            bookingsDiv.innerHTML = bookings.map(booking => `
                <div style="border: 1px solid #ddd; padding: 1rem; margin-bottom: 1rem; border-radius: 5px;">
                    <p><strong>${booking.team1} vs ${booking.team2}</strong></p>
                    <p>Stadium: ${booking.stadium}</p>
                    <p>Tickets: ${booking.ticketsCount}</p>
                    <p>Status: <span style="color: green; font-weight: bold;">${booking.status}</span></p>
                </div>
            `).join('');
        }
    }
}
