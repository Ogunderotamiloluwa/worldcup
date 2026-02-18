// Static database data
const INITIAL_DATA = {
  stadiums: [
    {
      id: 1,
      name: "Lusail Stadium",
      city: "Lusail",
      country: "Qatar",
      capacity: 80000,
      image: "https://via.placeholder.com/400x300?text=Lusail+Stadium",
      location: { lat: 25.3548, lng: 51.5442 }
    },
    {
      id: 2,
      name: "Al Bayt Stadium",
      city: "Al Khor",
      country: "Qatar",
      capacity: 60000,
      image: "https://via.placeholder.com/400x300?text=Al+Bayt+Stadium",
      location: { lat: 25.3753, lng: 51.6158 }
    },
    {
      id: 3,
      name: "Education City Stadium",
      city: "Doha",
      country: "Qatar",
      capacity: 45000,
      image: "https://via.placeholder.com/400x300?text=Education+City",
      location: { lat: 25.2778, lng: 51.4056 }
    },
    {
      id: 4,
      name: "Stadium 974",
      city: "Doha",
      country: "Qatar",
      capacity: 40000,
      image: "https://via.placeholder.com/400x300?text=Stadium+974",
      location: { lat: 25.2297, lng: 51.6205 }
    },
    {
      id: 5,
      name: "Al Thumama Stadium",
      city: "Doha",
      country: "Qatar",
      capacity: 40000,
      image: "https://via.placeholder.com/400x300?text=Al+Thumama",
      location: { lat: 25.3342, lng: 51.5567 }
    }
  ],

  matches: [
    // Group A
    {id: 1, homeTeam: "Argentina", awayTeam: "Saudi Arabia", date: "2026-06-21", time: "16:00", stadiumId: 1, price: 100, status: "upcoming"},
    {id: 2, homeTeam: "Mexico", awayTeam: "Poland", date: "2026-06-21", time: "13:00", stadiumId: 2, price: 95, status: "upcoming"},
    {id: 3, homeTeam: "Argentina", awayTeam: "Mexico", date: "2026-06-26", time: "16:00", stadiumId: 3, price: 150, status: "upcoming"},
    {id: 4, homeTeam: "Saudi Arabia", awayTeam: "Poland", date: "2026-06-26", time: "13:00", stadiumId: 4, price: 85, status: "upcoming"},
    {id: 5, homeTeam: "Poland", awayTeam: "Argentina", date: "2026-07-01", time: "16:00", stadiumId: 5, price: 130, status: "upcoming"},
    {id: 6, homeTeam: "Saudi Arabia", awayTeam: "Mexico", date: "2026-07-01", time: "16:00", stadiumId: 1, price: 100, status: "upcoming"},
    
    // Group B
    {id: 7, homeTeam: "France", awayTeam: "Australia", date: "2026-06-22", time: "13:00", stadiumId: 2, price: 120, status: "upcoming"},
    {id: 8, homeTeam: "Denmark", awayTeam: "Tunisia", date: "2026-06-22", time: "16:00", stadiumId: 3, price: 90, status: "upcoming"},
    {id: 9, homeTeam: "France", awayTeam: "Denmark", date: "2026-06-26", time: "16:00", stadiumId: 4, price: 140, status: "upcoming"},
    {id: 10, homeTeam: "Australia", awayTeam: "Tunisia", date: "2026-06-26", time: "13:00", stadiumId: 5, price: 85, status: "upcoming"},
    {id: 11, homeTeam: "Tunisia", awayTeam: "France", date: "2026-07-01", time: "13:00", stadiumId: 1, price: 110, status: "upcoming"},
    {id: 12, homeTeam: "Australia", awayTeam: "Denmark", date: "2026-07-01", time: "13:00", stadiumId: 2, price: 95, status: "upcoming"},
    
    // Group C
    {id: 13, homeTeam: "Spain", awayTeam: "Costa Rica", date: "2026-06-23", time: "16:00", stadiumId: 3, price: 105, status: "upcoming"},
    {id: 14, homeTeam: "Germany", awayTeam: "Japan", date: "2026-06-23", time: "13:00", stadiumId: 4, price: 115, status: "upcoming"},
    {id: 15, homeTeam: "Spain", awayTeam: "Germany", date: "2026-06-27", time: "16:00", stadiumId: 5, price: 160, status: "upcoming"},
    {id: 16, homeTeam: "Japan", awayTeam: "Costa Rica", date: "2026-06-27", time: "13:00", stadiumId: 1, price: 80, status: "upcoming"},
    {id: 17, homeTeam: "Costa Rica", awayTeam: "Germany", date: "2026-07-02", time: "16:00", stadiumId: 2, price: 90, status: "upcoming"},
    {id: 18, homeTeam: "Japan", awayTeam: "Spain", date: "2026-07-02", time: "16:00", stadiumId: 3, price: 125, status: "upcoming"},
    
    // Group D
    {id: 19, homeTeam: "Belgium", awayTeam: "Canada", date: "2026-06-23", time: "19:00", stadiumId: 4, price: 105, status: "upcoming"},
    {id: 20, homeTeam: "Morocco", awayTeam: "Croatia", date: "2026-06-23", time: "10:00", stadiumId: 5, price: 95, status: "upcoming"},
    {id: 21, homeTeam: "Belgium", awayTeam: "Morocco", date: "2026-06-27", time: "13:00", stadiumId: 1, price: 120, status: "upcoming"},
    {id: 22, homeTeam: "Canada", awayTeam: "Croatia", date: "2026-06-27", time: "10:00", stadiumId: 2, price: 85, status: "upcoming"},
    {id: 23, homeTeam: "Croatia", awayTeam: "Belgium", date: "2026-07-02", time: "13:00", stadiumId: 3, price: 110, status: "upcoming"},
    {id: 24, homeTeam: "Canada", awayTeam: "Morocco", date: "2026-07-02", time: "13:00", stadiumId: 4, price: 80, status: "upcoming"},
    
    // Group E
    {id: 25, homeTeam: "Brazil", awayTeam: "Serbia", date: "2026-06-24", time: "16:00", stadiumId: 5, price: 150, status: "upcoming"},
    {id: 26, homeTeam: "Switzerland", awayTeam: "Cameroon", date: "2026-06-24", time: "13:00", stadiumId: 1, price: 90, status: "upcoming"},
    {id: 27, homeTeam: "Brazil", awayTeam: "Switzerland", date: "2026-06-28", time: "16:00", stadiumId: 2, price: 160, status: "upcoming"},
    {id: 28, homeTeam: "Cameroon", awayTeam: "Serbia", date: "2026-06-28", time: "13:00", stadiumId: 3, price: 85, status: "upcoming"},
    {id: 29, homeTeam: "Serbia", awayTeam: "Switzerland", date: "2026-07-02", time: "13:00", stadiumId: 4, price: 95, status: "upcoming"},
    {id: 30, homeTeam: "Cameroon", awayTeam: "Brazil", date: "2026-07-02", time: "16:00", stadiumId: 5, price: 140, status: "upcoming"},
    
    // Group F
    {id: 31, homeTeam: "Netherlands", awayTeam: "Senegal", date: "2026-06-21", time: "10:00", stadiumId: 2, price: 110, status: "upcoming"},
    {id: 32, homeTeam: "Ecuador", awayTeam: "Qatar", date: "2026-06-21", time: "19:00", stadiumId: 3, price: 85, status: "upcoming"},
    {id: 33, homeTeam: "Netherlands", awayTeam: "Ecuador", date: "2026-06-25", time: "16:00", stadiumId: 4, price: 125, status: "upcoming"},
    {id: 34, homeTeam: "Senegal", awayTeam: "Qatar", date: "2026-06-25", time: "13:00", stadiumId: 5, price: 80, status: "upcoming"},
    {id: 35, homeTeam: "Qatar", awayTeam: "Netherlands", date: "2026-06-29", time: "16:00", stadiumId: 1, price: 95, status: "upcoming"},
    {id: 36, homeTeam: "Senegal", awayTeam: "Ecuador", date: "2026-06-29", time: "16:00", stadiumId: 2, price: 100, status: "upcoming"},
    
    // Group G
    {id: 37, homeTeam: "England", awayTeam: "Iran", date: "2026-06-21", time: "14:00", stadiumId: 4, price: 140, status: "upcoming"},
    {id: 38, homeTeam: "United States", awayTeam: "Wales", date: "2026-06-21", time: "20:00", stadiumId: 5, price: 130, status: "upcoming"},
    {id: 39, homeTeam: "England", awayTeam: "United States", date: "2026-06-25", time: "13:00", stadiumId: 1, price: 160, status: "upcoming"},
    {id: 40, homeTeam: "Wales", awayTeam: "Iran", date: "2026-06-25", time: "16:00", stadiumId: 2, price: 85, status: "upcoming"},
    {id: 41, homeTeam: "Iran", awayTeam: "United States", date: "2026-06-29", time: "13:00", stadiumId: 3, price: 100, status: "upcoming"},
    {id: 42, homeTeam: "Wales", awayTeam: "England", date: "2026-06-29", time: "13:00", stadiumId: 4, price: 150, status: "upcoming"},
    
    // Group H
    {id: 43, homeTeam: "Portugal", awayTeam: "Ghana", date: "2026-06-24", time: "10:00", stadiumId: 1, price: 105, status: "upcoming"},
    {id: 44, homeTeam: "Uruguay", awayTeam: "South Korea", date: "2026-06-24", time: "13:00", stadiumId: 2, price: 100, status: "upcoming"},
    {id: 45, homeTeam: "Portugal", awayTeam: "Uruguay", date: "2026-06-28", time: "13:00", stadiumId: 3, price: 135, status: "upcoming"},
    {id: 46, homeTeam: "South Korea", awayTeam: "Ghana", date: "2026-06-28", time: "16:00", stadiumId: 4, price: 90, status: "upcoming"},
    {id: 47, homeTeam: "Ghana", awayTeam: "Uruguay", date: "2026-07-02", time: "16:00", stadiumId: 5, price: 95, status: "upcoming"},
    {id: 48, homeTeam: "South Korea", awayTeam: "Portugal", date: "2026-07-02", time: "16:00", stadiumId: 1, price: 120, status: "upcoming"},
    
    // Round of 16
    {id: 49, homeTeam: "Winner A", awayTeam: "Runner-up B", date: "2026-07-04", time: "16:00", stadiumId: 2, price: 180, status: "upcoming"},
    {id: 50, homeTeam: "Winner C", awayTeam: "Runner-up D", date: "2026-07-04", time: "13:00", stadiumId: 3, price: 170, status: "upcoming"},
    {id: 51, homeTeam: "Winner E", awayTeam: "Runner-up F", date: "2026-07-05", time: "16:00", stadiumId: 4, price: 180, status: "upcoming"},
    {id: 52, homeTeam: "Winner G", awayTeam: "Runner-up H", date: "2026-07-05", time: "13:00", stadiumId: 5, price: 175, status: "upcoming"},
    {id: 53, homeTeam: "Winner B", awayTeam: "Runner-up A", date: "2026-07-06", time: "16:00", stadiumId: 1, price: 180, status: "upcoming"},
    {id: 54, homeTeam: "Winner D", awayTeam: "Runner-up C", date: "2026-07-06", time: "13:00", stadiumId: 2, price: 170, status: "upcoming"},
    {id: 55, homeTeam: "Winner F", awayTeam: "Runner-up E", date: "2026-07-07", time: "16:00", stadiumId: 3, price: 180, status: "upcoming"},
    {id: 56, homeTeam: "Winner H", awayTeam: "Runner-up G", date: "2026-07-07", time: "13:00", stadiumId: 4, price: 175, status: "upcoming"},
    
    // Quarterfinals
    {id: 57, homeTeam: "QF1 Winner", awayTeam: "QF2 Winner", date: "2026-07-09", time: "16:00", stadiumId: 5, price: 220, status: "upcoming"},
    {id: 58, homeTeam: "QF3 Winner", awayTeam: "QF4 Winner", date: "2026-07-09", time: "13:00", stadiumId: 1, price: 220, status: "upcoming"},
    {id: 59, homeTeam: "QF5 Winner", awayTeam: "QF6 Winner", date: "2026-07-10", time: "16:00", stadiumId: 2, price: 220, status: "upcoming"},
    {id: 60, homeTeam: "QF7 Winner", awayTeam: "QF8 Winner", date: "2026-07-10", time: "13:00", stadiumId: 3, price: 220, status: "upcoming"},
    
    // Semifinals
    {id: 61, homeTeam: "SF1 Winner", awayTeam: "SF2 Winner", date: "2026-07-14", time: "20:00", stadiumId: 4, price: 280, status: "upcoming"},
    {id: 62, homeTeam: "SF3 Winner", awayTeam: "SF4 Winner", date: "2026-07-15", time: "20:00", stadiumId: 5, price: 280, status: "upcoming"},
    
    // Third Place
    {id: 63, homeTeam: "Third Place 1", awayTeam: "Third Place 2", date: "2026-07-18", time: "16:00", stadiumId: 1, price: 150, status: "upcoming"},
    
    // Final
    {id: 64, homeTeam: "Final Winner 1", awayTeam: "Final Winner 2", date: "2026-07-19", time: "18:00", stadiumId: 1, price: 500, status: "upcoming"}
  ],

  users: [
    {
      id: 1,
      email: "admin@example.com",
      password: "hash_g10hvh",
      name: "Admin User",
      role: "admin"
    },
    {
      id: 2,
      email: "user@example.com",
      password: "hash_2fmjy1",
      name: "John Doe",
      role: "user"
    }
  ]
};

// Initialize localStorage if empty
function initializeData() {
  if (!localStorage.getItem('stadiums')) {
    localStorage.setItem('stadiums', JSON.stringify(INITIAL_DATA.stadiums));
  }
  if (!localStorage.getItem('matches')) {
    localStorage.setItem('matches', JSON.stringify(INITIAL_DATA.matches));
  }
  if (!localStorage.getItem('users')) {
    localStorage.setItem('users', JSON.stringify(INITIAL_DATA.users));
  }
  if (!localStorage.getItem('bookings')) {
    localStorage.setItem('bookings', JSON.stringify([]));
  }
  if (!localStorage.getItem('seats')) {
    initializeSeats();
  }
}

// Initialize seats for all matches
function initializeSeats() {
  const matches = JSON.parse(localStorage.getItem('matches') || '[]');
  const seatsData = {};
  
  matches.forEach(match => {
    seatsData[match.id] = generateSeats(200); // 200 seats per match
  });
  
  localStorage.setItem('seats', JSON.stringify(seatsData));
}

// Generate seat map with sections
function generateSeats(count) {
  const seats = [];
  const rows = Math.ceil(count / 20);
  let seatId = 0;
  
  for (let row = 1; row <= rows; row++) {
    for (let col = 1; col <= 20; col++) {
      if (seatId < count) {
        seats.push({
          id: seatId++,
          row: row,
          col: col,
          section: row <= rows / 3 ? 'VIP' : row <= (2 * rows) / 3 ? 'Regular' : 'Economy',
          status: 'available', // available, selected, booked
          price: row <= rows / 3 ? 200 : row <= (2 * rows) / 3 ? 100 : 50
        });
      }
    }
  }
  
  return seats;
}

// Data access functions
function getStadiums() {
  return JSON.parse(localStorage.getItem('stadiums') || '[]');
}

function getMatches() {
  return JSON.parse(localStorage.getItem('matches') || '[]');
}

function getUsers() {
  return JSON.parse(localStorage.getItem('users') || '[]');
}

function getBookings() {
  return JSON.parse(localStorage.getItem('bookings') || '[]');
}

function getSeats(matchId) {
  const seats = JSON.parse(localStorage.getItem('seats') || '{}');
  return seats[matchId] || [];
}

function updateSeats(matchId, seats) {
  const seatsData = JSON.parse(localStorage.getItem('seats') || '{}');
  seatsData[matchId] = seats;
  localStorage.setItem('seats', JSON.stringify(seatsData));
}

function addBooking(booking) {
  const bookings = getBookings();
  bookings.push(booking);
  localStorage.setItem('bookings', JSON.stringify(bookings));
  return booking;
}

function addUser(user) {
  const users = getUsers();
  users.push(user);
  localStorage.setItem('users', JSON.stringify(users));
  return user;
}

function addStadium(stadium) {
  const stadiums = getStadiums();
  stadium.id = Math.max(...stadiums.map(s => s.id), 0) + 1;
  stadiums.push(stadium);
  localStorage.setItem('stadiums', JSON.stringify(stadiums));
  return stadium;
}

function addMatch(match) {
  const matches = getMatches();
  match.id = Math.max(...matches.map(m => m.id), 0) + 1;
  matches.push(match);
  localStorage.setItem('matches', JSON.stringify(matches));
  
  // Initialize seats for new match
  const seatsData = JSON.parse(localStorage.getItem('seats') || '{}');
  seatsData[match.id] = generateSeats(200);
  localStorage.setItem('seats', JSON.stringify(seatsData));
  
  return match;
}

function deleteBooking(bookingId) {
  const bookings = getBookings();
  const index = bookings.findIndex(b => b.id === bookingId);
  if (index > -1) {
    bookings.splice(index, 1);
    localStorage.setItem('bookings', JSON.stringify(bookings));
    return true;
  }
  return false;
}

// Initialize data on page load
initializeData();

// Helper function to get all localStorage data in one object
function getLocalStorageData() {
  return {
    users: getUsers(),
    stadiums: getStadiums(),
    matches: getMatches(),
    bookings: getBookings(),
    seats: JSON.parse(localStorage.getItem('seats') || '{}'),
    favorites: JSON.parse(localStorage.getItem('favorites') || '[]'),
    notifications: JSON.parse(localStorage.getItem('notifications') || '[]')
  };
}