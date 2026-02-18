// Authentication system

function register(email, password, name) {
  // Validation
  if (!validateEmail(email)) {
    showToast('Invalid email format', 'error');
    return false;
  }
  
  if (!validatePassword(password)) {
    showToast('Password must be at least 6 characters', 'error');
    return false;
  }
  
  if (!name || name.trim().length === 0) {
    showToast('Name is required', 'error');
    return false;
  }
  
  // Check if user already exists
  const users = getUsers();
  if (users.some(u => u.email === email)) {
    showToast('User already exists', 'error');
    return false;
  }
  
  // Create new user
  const newUser = {
    id: Math.max(...users.map(u => u.id), 0) + 1,
    email: email,
    password: hashPassword(password),
    name: name,
    role: 'user'
  };
  
  addUser(newUser);
  showToast('Registration successful! Please login.', 'success');
  return true;
}

function login(email, password) {
  // Validation
  if (!validateEmail(email)) {
    showToast('Invalid email format', 'error');
    return false;
  }
  
  // Find user
  const users = getUsers();
  const user = users.find(u => u.email === email);
  
  if (!user) {
    showToast('User not found', 'error');
    return false;
  }
  
  // Check password (simple comparison for demo)
  if (user.password !== hashPassword(password)) {
    showToast('Invalid password', 'error');
    return false;
  }
  
  // Set current user (without password)
  const loggedInUser = { ...user };
  delete loggedInUser.password;
  setCurrentUser(loggedInUser);
  
  showToast('Login successful!', 'success');
  return true;
}

function logout() {
  clearCurrentUser();
  showToast('Logged out successfully', 'success');
  window.location.href = 'index.html';
}

function updateUserProfile(updates) {
  const users = getUsers();
  const currentUser = getCurrentUser();
  
  if (!currentUser) {
    showToast('Not logged in', 'error');
    return false;
  }
  
  const userIndex = users.findIndex(u => u.id === currentUser.id);
  if (userIndex === -1) {
    showToast('User not found', 'error');
    return false;
  }
  
  // Update user
  users[userIndex] = { ...users[userIndex], ...updates };
  localStorage.setItem('users', JSON.stringify(users));
  
  // Update session
  const updatedUser = { ...users[userIndex] };
  delete updatedUser.password;
  setCurrentUser(updatedUser);
  
  showToast('Profile updated', 'success');
  return true;
}

// Check authentication on page load
function checkAuth() {
  initDarkMode();
  updateAuthUI();
}

function updateAuthUI() {
  const currentUser = getCurrentUser();
  const authContainer = document.getElementById('auth-container');
  
  if (!authContainer) return;
  
  if (currentUser) {
    authContainer.innerHTML = `
      <span class="user-name">${currentUser.name}</span>
      ${currentUser.role === 'admin' ? '<a href="admin.html" class="btn-small">Admin</a>' : ''}
      <a href="dashboard.html" class="btn-small">Dashboard</a>
      <button onclick="logout()" class="btn-small btn-logout">Logout</button>
    `;
  } else {
    authContainer.innerHTML = `
      <button onclick="openLoginModal()" class="btn-small">Login</button>
      <button onclick="openRegisterModal()" class="btn-small">Register</button>
    `;
  }
}

function openLoginModal() {
  const modal = document.getElementById('login-modal');
  if (modal) modal.style.display = 'flex';
}

function closeLoginModal() {
  const modal = document.getElementById('login-modal');
  if (modal) modal.style.display = 'none';
}

function openRegisterModal() {
  const modal = document.getElementById('register-modal');
  if (modal) modal.style.display = 'flex';
}

function closeRegisterModal() {
  const modal = document.getElementById('register-modal');
  if (modal) modal.style.display = 'none';
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;
  
  if (login(email, password)) {
    closeLoginModal();
    updateAuthUI();
    
    // Check if we're on booking page or match-details page with pending booking
    if ((window.location.href.includes('booking.html') || window.location.href.includes('match-details.html')) && sessionStorage.getItem('pendingBooking')) {
      // Reload the booking summary or proceed to booking with auth
      if (window.location.href.includes('match-details.html')) {
        // For match-details, just show success message and clear the form
        showToast('Login successful! Now proceed to payment', 'success');
        document.getElementById('login-form').reset();
      } else if (typeof displayBookingSummary === 'function') {
        // For booking page, reload the booking summary with auth
        displayBookingSummary();
        showToast('Login successful! Ready to proceed to payment', 'success');
      }
    } else {
      // Normal login flow - go to dashboard
      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 1000);
    }
  }
}

function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById('register-name').value;
  const email = document.getElementById('register-email').value;
  const password = document.getElementById('register-password').value;
  
  if (register(email, password, name)) {
    closeRegisterModal();
    document.getElementById('register-form').reset();
    
    // After registering, show login form to log in
    showToast('Registration successful! Please log in.', 'success');
    setTimeout(() => {
      document.getElementById('login-email').value = email;
      openLoginModal();
    }, 500);
  }
}

// Close modal when clicking outside
function initModalClosers() {
  const loginModal = document.getElementById('login-modal');
  const registerModal = document.getElementById('register-modal');
  
  if (loginModal) {
    loginModal.addEventListener('click', (e) => {
      if (e.target === loginModal) closeLoginModal();
    });
  }
  
  if (registerModal) {
    registerModal.addEventListener('click', (e) => {
      if (e.target === registerModal) closeRegisterModal();
    });
  }
}

// Function to inject auth modals dynamically if they don't exist
function ensureAuthModals() {
  // Check if modals already exist
  if (document.getElementById('login-modal')) return;
  
  const modalHTML = `
    <!-- Login Modal -->
    <div id="login-modal" class="modal">
      <div class="modal-content">
        <div class="modal-header">
          <h2>Login</h2>
          <button class="modal-close" onclick="closeLoginModal()">&times;</button>
        </div>
        <form id="login-form" onsubmit="handleLogin(event)">
          <input type="email" id="login-email" placeholder="Email" required>
          <input type="password" id="login-password" placeholder="Password" required>
          <button type="submit" class="btn-primary">Login</button>
        </form>
        <p style="text-align: center; margin-top: 1rem;">Don't have an account? <a href="#" onclick="openRegisterModal()">Register here</a></p>
      </div>
    </div>

    <!-- Register Modal -->
    <div id="register-modal" class="modal">
      <div class="modal-content">
        <div class="modal-header">
          <h2>Create Account</h2>
          <button class="modal-close" onclick="closeRegisterModal()">&times;</button>
        </div>
        <form id="register-form" onsubmit="handleRegister(event)">
          <input type="text" id="register-name" placeholder="Full Name" required>
          <input type="email" id="register-email" placeholder="Email" required>
          <input type="password" id="register-password" placeholder="Password (min 6 chars)" required>
          <button type="submit" class="btn-primary">Register</button>
        </form>
        <p style="text-align: center; margin-top: 1rem;">Already have an account? <a href="#" onclick="openLoginModal()">Login here</a></p>
      </div>
    </div>
  `;
  
  // Create a container and append modals to body
  const modalContainer = document.createElement('div');
  modalContainer.innerHTML = modalHTML;
  document.body.appendChild(modalContainer);
  
  // Re-initialize modal closers
  initModalClosers();
}

// Make globally available
window.ensureAuthModals = ensureAuthModals;
