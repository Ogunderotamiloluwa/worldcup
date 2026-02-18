// Booking and payment system

let selectedPaymentMethod = 'card';

// Check if user logs in during payment and has pending booking
function handleLoginFromPayment() {
  const currentUser = getCurrentUser();
  if (currentUser && sessionStorage.getItem('pendingBooking')) {
    // User just logged in and has a pending booking
    const bookingData = JSON.parse(sessionStorage.getItem('pendingBooking'));
    // Show booking summary with the pending data
    displayBookingSummary();
  }
}

function selectPaymentMethod(method) {
  selectedPaymentMethod = method;
  
  // Update active button
  document.querySelectorAll('.payment-method').forEach(btn => {
    btn.classList.remove('active');
  });
  event.target.closest('.payment-method').classList.add('active');
  
  // Hide all forms
  document.getElementById('card-form').style.display = 'none';
  document.getElementById('paypal-form').style.display = 'none';
  document.getElementById('google-form').style.display = 'none';
  document.getElementById('apple-form').style.display = 'none';
  
  // Show selected form
  const formId = method + '-form';
  const form = document.getElementById(formId);
  if (form) {
    form.style.display = 'block';
  }
  
  // Update button text
  const processBtn = document.getElementById('process-btn');
  if (processBtn) {
    if (method === 'card') {
      processBtn.textContent = '🔒 Process Payment';
    } else if (method === 'paypal') {
      processBtn.textContent = '🅿️ Pay with PayPal';
    } else if (method === 'google') {
      processBtn.textContent = '🔵 Pay with Google Pay';
    } else if (method === 'apple') {
      processBtn.textContent = '🍎 Pay with Apple Pay';
    }
  }
}

function initiatePayment(matchId) {
  const currentUser = getCurrentUser();
  
  if (!currentUser) {
    showToast('Please login first', 'error');
    window.location.href = 'index.html';
    return;
  }

  const selected = getSelectedSeats(matchId);
  
  if (selected.length === 0) {
    showToast('Please select at least one seat', 'error');
    return;
  }

  // Show payment form
  const paymentModal = document.getElementById('payment-modal');
  if (paymentModal) {
    paymentModal.style.display = 'flex';
  }
}

function processPayment(e) {
  e.preventDefault();
  
  // Check terms agreement
  const termsCheckbox = document.getElementById('terms-checkbox');
  if (!termsCheckbox || !termsCheckbox.checked) {
    showToast('Please agree to terms and conditions', 'error');
    return;
  }

  // Process based on selected method
  if (selectedPaymentMethod === 'card') {
    processCardPayment();
  } else if (selectedPaymentMethod === 'paypal') {
    processPayPalPayment();
  } else if (selectedPaymentMethod === 'google') {
    processGooglePayment();
  } else if (selectedPaymentMethod === 'apple') {
    processApplePayment();
  }
}

function processCardPayment() {
  const cardNumber = document.getElementById('card-number').value;
  const expiry = document.getElementById('expiry').value;
  const cvv = document.getElementById('cvv').value;
  const cardHolder = document.getElementById('card-holder').value;

  // Validation
  if (!cardHolder || cardHolder.trim().length === 0) {
    showToast('Cardholder name is required', 'error');
    return;
  }

  if (!validateCardNumber(cardNumber)) {
    showToast('Invalid card number', 'error');
    return;
  }

  if (!validateCVV(cvv)) {
    showToast('Invalid CVV', 'error');
    return;
  }

  // Show loading
  const submitBtn = document.querySelector('#payment-form button[type="submit"]');
  const originalText = submitBtn.textContent;
  showLoading(submitBtn.parentElement);

  // Simulate payment processing
  setTimeout(() => {
    completeBooking();
    showLoading(submitBtn.parentElement, false);
    submitBtn.textContent = originalText;
    closePaymentModal();
  }, 2000);
}

function processPayPalPayment() {
  const paypalEmail = document.getElementById('paypal-email').value;

  if (!paypalEmail || paypalEmail.trim().length === 0) {
    showToast('PayPal email is required', 'error');
    return;
  }

  if (!validateEmail(paypalEmail)) {
    showToast('Invalid email format', 'error');
    return;
  }

  // Show loading
  const submitBtn = document.querySelector('#payment-form button[type="submit"]');
  const originalText = submitBtn.textContent;
  submitBtn.textContent = '⏳ Redirecting to PayPal...';
  submitBtn.disabled = true;

  // Simulate redirect to PayPal
  setTimeout(() => {
    showToast('PayPal payment processed successfully!', 'success');
    completeBooking();
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
    closePaymentModal();
  }, 1500);
}

function processGooglePayment() {
  // Show loading
  const submitBtn = document.querySelector('#payment-form button[type="submit"]');
  const originalText = submitBtn.textContent;
  submitBtn.textContent = '⏳ Processing with Google Pay...';
  submitBtn.disabled = true;

  // Simulate Google Pay processing
  setTimeout(() => {
    showToast('Google Pay payment processed successfully!', 'success');
    completeBooking();
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
    closePaymentModal();
  }, 1500);
}

function processApplePayment() {
  // Show loading
  const submitBtn = document.querySelector('#payment-form button[type="submit"]');
  const originalText = submitBtn.textContent;
  submitBtn.textContent = '⏳ Processing with Apple Pay...';
  submitBtn.disabled = true;

  // Simulate Apple Pay processing
  setTimeout(() => {
    showToast('Apple Pay payment processed successfully!', 'success');
    completeBooking();
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
    closePaymentModal();
  }, 1500);
}

function completeBooking() {
  const currentUser = getCurrentUser();
  const bookingData = JSON.parse(sessionStorage.getItem('pendingBooking'));
  const match = getMatch(bookingData.matchId);
  const seats = getSeats(bookingData.matchId);
  
  // Create booking object
  const booking = {
    id: generateId(),
    userId: currentUser.id,
    matchId: bookingData.matchId,
    seatIds: bookingData.seatIds,
    seatNumbers: bookingData.seatIds.map(id => {
      const seat = seats.find(s => s.id === id);
      return `${seat.row}-${seat.col}`;
    }),
    total: bookingData.totalPrice,
    date: new Date().toISOString(),
    status: 'confirmed'
  };

  // Save booking
  addBooking(booking);

  // Mark seats as booked
  confirmBooking(bookingData.matchId);

  // Clear session
  sessionStorage.removeItem('pendingBooking');

  // Show confirmation
  showConfirmation(booking);
}

function closePaymentModal() {
  const modal = document.getElementById('payment-modal');
  if (modal) modal.style.display = 'none';
}

function showConfirmation(booking) {
  const match = getMatch(booking.matchId);
  const stadium = getStadium(match.stadiumId);

  let confirmationHTML = `
    <div class="booking-confirmation">
      <div class="confirmation-icon">✅</div>
      <h2>Booking Confirmed!</h2>
      <div class="ticket-info">
        <p><strong>Booking ID:</strong> ${booking.id}</p>
        <p><strong>Match:</strong> ${match.homeTeam} vs ${match.awayTeam}</p>
        <p><strong>Date:</strong> ${formatDate(match.date)} at ${formatTime(match.time)}</p>
        <p><strong>Stadium:</strong> ${stadium.name}</p>
        <p><strong>Seats:</strong> ${booking.seatNumbers.join(', ')}</p>
        <p><strong>Total Price:</strong> ${formatCurrency(booking.total)}</p>
      </div>
      <div id="qr-code-container" class="qr-code"></div>
      <p style="margin-top: 1rem; font-size: 0.9rem; color: #666;">
        Your QR code will be generated and sent to your email. You can also view it in your dashboard.
      </p>
      <button onclick="goToDashboard()" class="btn-primary">View in Dashboard</button>
      <button onclick="goToMatches()" class="btn-secondary">Book More Tickets</button>
    </div>
  `;

  document.getElementById('confirmation-container').innerHTML = confirmationHTML;
  document.getElementById('booking-form').style.display = 'none';

  // Generate and display QR code
  generateAndDisplayQR(booking.id, booking.matchId, booking.seatNumbers.join(','));
}

function generateAndDisplayQR(bookingId, matchId, seatNumbers) {
  const qrContent = generateQRContent(bookingId, matchId, seatNumbers.split(','));
  const container = document.getElementById('qr-code-container');
  
  if (typeof QRCode !== 'undefined') {
    // Clear container
    container.innerHTML = '';
    
    // Generate QR code
    new QRCode(container, {
      text: qrContent,
      width: 200,
      height: 200,
      colorDark: '#000000',
      colorLight: '#ffffff',
      correctLevel: QRCode.CorrectLevel.H
    });
  }
}

function goToDashboard() {
  window.location.href = 'dashboard.html';
}

function goToMatches() {
  window.location.href = 'matches.html';
}

function closePaymentModal() {
  const modal = document.getElementById('payment-modal');
  if (modal) modal.style.display = 'none';
}
