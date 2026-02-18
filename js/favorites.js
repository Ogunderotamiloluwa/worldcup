// Favorites/Wishlist System

function getFavorites() {
  const data = getLocalStorageData();
  return data.favorites || [];
}

function addToFavorites(matchId) {
  const data = getLocalStorageData();
  if (!data.favorites) {
    data.favorites = [];
  }
  
  if (!data.favorites.includes(matchId)) {
    data.favorites.push(matchId);
    localStorage.setItem('worldCupData', JSON.stringify(data));
    showToast('Added to Favorites ❤️', 'success');
    return true;
  }
  return false;
}

function removeFromFavorites(matchId) {
  const data = getLocalStorageData();
  if (data.favorites) {
    data.favorites = data.favorites.filter(id => id !== matchId);
    localStorage.setItem('worldCupData', JSON.stringify(data));
    showToast('Removed from Favorites', 'info');
    return true;
  }
  return false;
}

function isFavorite(matchId) {
  const favorites = getFavorites();
  return favorites.includes(matchId);
}

function toggleFavorite(matchId) {
  if (isFavorite(matchId)) {
    removeFromFavorites(matchId);
  } else {
    addToFavorites(matchId);
  }
  // Update heart icon if it exists
  const heartBtn = document.querySelector(`[data-favorite-btn="${matchId}"]`);
  if (heartBtn) {
    heartBtn.innerHTML = isFavorite(matchId) ? '❤️' : '🤍';
  }
}

function displayFavoritesPage() {
  const favorites = getFavorites();
  const matches = getMatches();
  const favoriteMatches = matches.filter(m => favorites.includes(m.id));
  
  const container = document.getElementById('favorites-container');
  if (!container) return;
  
  if (favoriteMatches.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 3rem; color: var(--text-light);">
        <div style="font-size: 3rem; margin-bottom: 1rem;">🤍</div>
        <h3>No Favorites Yet</h3>
        <p>Start adding matches to your favorites!</p>
        <a href="matches.html" class="btn-primary" style="display: inline-block; margin-top: 1rem;">Browse Matches</a>
      </div>
    `;
  } else {
    let html = '<div class="grid grid-2">';
    favoriteMatches.forEach(match => {
      html += createMatchCard(match, true);
    });
    html += '</div>';
    container.innerHTML = html;
  }
}

function createMatchCard(match, isFav = false) {
  const stadium = getStadium(match.stadiumId);
  const isFavNow = isFavorite(match.id);
  const availableSeats = getAvailableSeatCount(match.id);
  const seatPercentage = (availableSeats / 200) * 100;
  
  let statusBadge = '';
  if (availableSeats < 20) {
    statusBadge = '<span class="badge badge-danger">Limited Seats</span>';
  } else if (availableSeats < 50) {
    statusBadge = '<span class="badge badge-warning">Filling Up</span>';
  } else {
    statusBadge = '<span class="badge badge-success">Available</span>';
  }
  
  return `
    <div class="card">
      <div class="match-header">
        <div style="display: flex; justify-content: space-between; align-items: start; gap: 1rem;">
          <div>
            <div class="match-teams">${match.homeTeam} vs ${match.awayTeam}</div>
            <div style="font-size: 0.85rem; margin-top: 0.5rem; opacity: 0.9;">${stadium.name}</div>
          </div>
          <button onclick="toggleFavorite(${match.id})" data-favorite-btn="${match.id}" 
                  style="background: none; border: none; font-size: 1.5rem; cursor: pointer; padding: 0;">
            ${isFavNow ? '❤️' : '🤍'}
          </button>
        </div>
      </div>
      <div class="match-info">
        <div class="match-detail">
          <span class="match-detail-label">Date:</span>
          <span>${formatDate(match.date)}</span>
        </div>
        <div class="match-detail">
          <span class="match-detail-label">Time:</span>
          <span>${formatTime(match.time)}</span>
        </div>
        <div class="match-detail">
          <span class="match-detail-label">Price:</span>
          <span><strong>${formatCurrency(match.price)}</strong></span>
        </div>
        <div style="margin-top: 1rem;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
            <span class="match-detail-label">Seats:</span>
            <span>${availableSeats}/200</span>
          </div>
          <div class="progress-bar" style="height: 6px; background: var(--border); border-radius: 3px; overflow: hidden;">
            <div class="progress-fill" style="height: 100%; width: ${seatPercentage}%; background: linear-gradient(90deg, var(--success) 0%, var(--primary) 100%);"></div>
          </div>
        </div>
        <div style="margin-top: 1rem; display: flex; gap: 0.5rem;">
          ${statusBadge}
        </div>
      </div>
      <div class="match-footer">
        <a href="match-details.html?id=${match.id}" class="btn-primary" style="flex: 1; text-align: center;">
          View & Book
        </a>
      </div>
    </div>
  `;
}

// Make functions globally accessible
window.toggleFavorite = toggleFavorite;
