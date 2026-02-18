# World Cup 2026 Ticket Booking System

A modern web application for booking FIFA World Cup 2026 tickets. Users can browse matches, select seats, add them to cart, and complete their booking with various payment methods.

## Features

- 🎫 Browse World Cup matches and stadiums
- 💺 Interactive seat selection with real-time cart updates
- ❤️ Save favorite matches
- 🛒 Shopping cart with seat management
- 💳 Multiple payment methods (Card, PayPal, Google Pay, Apple Pay)
- 👤 User authentication and registration
- 🌙 Dark mode support
- 📱 Fully responsive design
- 🎨 Modern UI with smooth animations

## Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Storage**: LocalStorage for data persistence
- **Styling**: Custom CSS with responsive grid layouts
- **Features**: Dark mode, animations, notifications

## Project Structure

```
├── index.html           # Home page
├── matches.html         # Browse all matches
├── match-details.html   # Match details and seat selection
├── cart-summary.html    # Shopping cart
├── booking.html         # Payment/booking page
├── stadiums.html        # Stadium information
├── favorites.html       # Saved favorite matches
├── admin.html           # Admin panel
├── style.css            # Global styles
├── js/
│   ├── data.js          # Data management & localStorage
│   ├── utils.js         # Utility functions
│   ├── auth.js          # Authentication
│   ├── seats.js         # Seat selection system
│   ├── booking.js       # Booking & payment
│   ├── matches.js       # Match functionality
│   ├── favorites.js     # Favorites management
│   ├── dashboard.js     # Admin dashboard
│   └── notifications.js # Notification system
└── assets/
    └── images/          # Project assets
```

## Getting Started

1. Clone the repository
2. Open `index.html` in your web browser
3. Browse matches and select your preferred seats
4. Add them to cart and proceed to checkout

## Features in Detail

### Seat Selection
- Real-time seat availability updates
- Interactive seat map with different status indicators
- Instant cart updates when seats are selected

### Cart Management
- View all selected seats with prices
- Remove individual seats or clear entire cart
- See total cost breakdown

### Payment Methods
- Credit/Debit Card
- PayPal
- Google Pay
- Apple Pay

### Authentication
- User registration and login
- Secure session management
- Admin dashboard for managing events

## Local Storage Structure

- `stadiums` - Stadium data
- `matches` - Match information
- `seats` - Seat availability by match
- `users` - User credentials
- `bookings` - Booking history
- `favorites` - User favorite matches

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## License

All rights reserved © 2026 World Cup Ticket System
