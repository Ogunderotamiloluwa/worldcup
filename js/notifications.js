// Notification and Alerts System

function getNotifications() {
  const user = getCurrentUser();
  if (!user) return [];
  const data = getLocalStorageData();
  return data.notifications || [];
}

function addNotification(message, type = 'info', matchId = null) {
  const data = getLocalStorageData();
  if (!data.notifications) {
    data.notifications = [];
  }
  
  const notification = {
    id: Date.now(),
    message: message,
    type: type, // 'info', 'success', 'warning', 'error'
    read: false,
    timestamp: new Date().toISOString(),
    matchId: matchId
  };
  
  data.notifications.push(notification);
  
  // Keep only last 50 notifications
  if (data.notifications.length > 50) {
    data.notifications = data.notifications.slice(-50);
  }
  
  localStorage.setItem('worldCupData', JSON.stringify(data));
  return notification;
}

function markNotificationAsRead(notificationId) {
  const data = getLocalStorageData();
  const notification = data.notifications?.find(n => n.id === notificationId);
  if (notification) {
    notification.read = true;
    localStorage.setItem('worldCupData', JSON.stringify(data));
  }
}

function getUnreadNotifications() {
  return getNotifications().filter(n => !n.read);
}

function clearAllNotifications() {
  const data = getLocalStorageData();
  data.notifications = [];
  localStorage.setItem('worldCupData', JSON.stringify(data));
}

// Auto-create notifications for common events
function notifyBookingCreated(matchId, seatCount, total) {
  const match = getMatch(matchId);
  addNotification(
    `✓ Booking confirmed for ${match.homeTeam} vs ${match.awayTeam}. ${seatCount} seat(s) for ${formatCurrency(total)}`,
    'success',
    matchId
  );
}

function notifyBookingCancelled(matchId) {
  const match = getMatch(matchId);
  addNotification(
    `✗ Booking cancelled for ${match.homeTeam} vs ${match.awayTeam}. Seats released.`,
    'info',
    matchId
  );
}

function notifyLowSeatsAlert(matchId) {
  const match = getMatch(matchId);
  const available = getAvailableSeatCount(matchId);
  if (available < 20) {
    addNotification(
      `⚠️ Limited seats remaining for ${match.homeTeam} vs ${match.awayTeam}! Only ${available} seats left.`,
      'warning',
      matchId
    );
  }
}

// Make globally accessible
window.addNotification = addNotification;
window.markNotificationAsRead = markNotificationAsRead;
