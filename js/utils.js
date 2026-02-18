// Utility functions

// Date formatting
function formatDate(dateString) {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('en-US', options);
}

function formatTime(timeString) {
  const [hours, minutes] = timeString.split(':');
  return `${hours}:${minutes}`;
}

function formatDateTime(date, time) {
  return `${formatDate(date)} at ${formatTime(time)}`;
}

// Get stadium name by ID
function getStadiumName(stadiumId) {
  const stadiums = getStadiums();
  const stadium = stadiums.find(s => s.id === stadiumId);
  return stadium ? stadium.name : 'Unknown Stadium';
}

// Get match details
function getMatch(matchId) {
  const matches = getMatches();
  return matches.find(m => m.id === matchId);
}

function getStadium(stadiumId) {
  const stadiums = getStadiums();
  return stadiums.find(s => s.id === stadiumId);
}

// Countdown timer
function getCountdown(targetDate) {
  const target = new Date(targetDate).getTime();
  const now = new Date().getTime();
  const difference = target - now;

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isOver: true };
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((difference % (1000 * 60)) / 1000);

  return { days, hours, minutes, seconds, isOver: false };
}

// Validation
function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

function validatePassword(password) {
  return password.length >= 6;
}

function validateCardNumber(cardNumber) {
  return /^\d{16}$/.test(cardNumber.replace(/\s/g, ''));
}

function validateCVV(cvv) {
  return /^\d{3,4}$/.test(cvv);
}

// Toast notifications
function showToast(message, type = 'info', duration = 3000) {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  
  document.body.appendChild(toast);
  
  // Trigger animation
  setTimeout(() => toast.classList.add('show'), 10);
  
  // Remove after duration
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// UUID generator
function generateId() {
  return 'id_' + Math.random().toString(36).substr(2, 9);
}

// QR Code content generator
function generateQRContent(bookingId, matchId, seats) {
  return `WC_TICKET|${bookingId}|${matchId}|${seats.join(',')}`;
}

// Format currency
function formatCurrency(amount) {
  return '$' + amount.toFixed(2);
}

// Get available seat count
function getAvailableSeatCount(matchId) {
  const seats = getSeats(matchId);
  return seats.filter(s => s.status === 'available').length;
}

// Get booking by ID
function getBooking(bookingId) {
  const bookings = getBookings();
  return bookings.find(b => b.id === bookingId);
}

// Search matches
function searchMatches(query) {
  const matches = getMatches();
  const stadiums = getStadiums();
  
  return matches.filter(match => {
    const stadium = getStadium(match.stadiumId);
    const homeTeam = match.homeTeam.toLowerCase();
    const awayTeam = match.awayTeam.toLowerCase();
    const stadiumName = stadium ? stadium.name.toLowerCase() : '';
    const q = query.toLowerCase();
    
    return homeTeam.includes(q) || awayTeam.includes(q) || stadiumName.includes(q);
  });
}

// Filter matches
function filterMatches(filters = {}) {
  let matches = getMatches();
  
  if (filters.date) {
    matches = matches.filter(m => m.date === filters.date);
  }
  
  if (filters.stadiumId) {
    matches = matches.filter(m => m.stadiumId === filters.stadiumId);
  }
  
  if (filters.team) {
    const team = filters.team.toLowerCase();
    matches = matches.filter(m => 
      m.homeTeam.toLowerCase().includes(team) || 
      m.awayTeam.toLowerCase().includes(team)
    );
  }
  
  return matches;
}

// Sort by date
function sortByDate(matches, ascending = true) {
  return matches.sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    return ascending ? dateA - dateB : dateB - dateA;
  });
}

// Get unique dates
function getUniqueDates(matches) {
  const dates = new Set(matches.map(m => m.date));
  return Array.from(dates).sort();
}

// Calculate total revenue
function calculateTotalRevenue() {
  const bookings = getBookings();
  return bookings.reduce((total, booking) => total + booking.total, 0);
}

// Get bookings by user
function getBookingsByUser(userId) {
  const bookings = getBookings();
  return bookings.filter(b => b.userId === userId);
}

// Dark mode toggle
function toggleDarkMode() {
  document.body.classList.toggle('dark-mode');
  localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

function initDarkMode() {
  if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
  }
}

// Simple password hashing (for demo only - NOT SECURE)
function hashPassword(password) {
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return 'hash_' + Math.abs(hash).toString(36);
}

// Loading animation
function showLoading(element, show = true) {
  if (show) {
    element.innerHTML = '<div class="spinner"></div>';
    element.classList.add('loading');
  } else {
    element.classList.remove('loading');
  }
}

// Check if user is logged in
function isLoggedIn() {
  return sessionStorage.getItem('currentUser') !== null;
}

// Get current user
function getCurrentUser() {
  const userJson = sessionStorage.getItem('currentUser');
  return userJson ? JSON.parse(userJson) : null;
}

// Set current user
function setCurrentUser(user) {
  sessionStorage.setItem('currentUser', JSON.stringify(user));
}

// Clear current user
function clearCurrentUser() {
  sessionStorage.removeItem('currentUser');
}

// Check if user is admin
function isAdmin() {
  const user = getCurrentUser();
  return user && user.role === 'admin';
}

// Redirect if not logged in
function requireLogin() {
  if (!isLoggedIn()) {
    window.location.href = 'index.html';
    return false;
  }
  return true;
}

// Redirect if not admin
function requireAdmin() {
  if (!isAdmin()) {
    window.location.href = 'index.html';
    return false;
  }
  return true;
}

// Number formatting
function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// Update cart badge count on all pages
function updateCartBadge() {
  const data = getLocalStorageData();
  let totalSelectedSeats = 0;
  
  // Count all selected seats across all matches
  if (data.matches) {
    data.matches.forEach(match => {
      if (match.seats) {
        const selected = match.seats.filter(s => s.status === 'selected');
        totalSelectedSeats += selected.length;
      }
    });
  }
  
  // Update navbar badge
  const navbarBadge = document.getElementById('navbar-cart-badge');
  if (navbarBadge) {
    navbarBadge.textContent = totalSelectedSeats;
  }
}

// Initialize cart badge on page load
function initCartBadge() {
  // Update badge when page loads
  updateCartBadge();
  
  // Update badge periodically to reflect changes from other windows/tabs
  setInterval(updateCartBadge, 1000);
}
