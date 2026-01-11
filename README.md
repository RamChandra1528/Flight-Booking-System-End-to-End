# Flight Booking System

A full-stack flight booking application with dynamic surge pricing, wallet management, and PDF ticket generation.

## Features

### Core Features
-  **Database-Driven Flight Search** - 15 flights seeded in MongoDB
-  **Dynamic Surge Pricing** - 10% price increase after 3 booking attempts within 5 minutes
-  **Wallet System** - ₹50,000 default balance with real-time deduction
-  **PDF Ticket Generation** - Downloadable tickets with complete booking details
-  **Booking History** - Complete history with re-download capability

### Bonus Features
-  **JWT Authentication** - Secure login/registration system
-  **Search & Filters** - Filter by departure/arrival cities
-  **Price Sorting** - Sort flights by price (ascending/descending)
-  **Surge Pricing Indicators** - Visual indicators showing surge status and attempt count
-  **Responsive UI** - Mobile-friendly design with TailwindCSS
-  **Docker Setup** - Complete containerization with Docker Compose
-  **Professional UI/UX** - Clean, modern interface

## Tech Stack

### Backend
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (jsonwebtoken)
- **PDF Generation**: PDFKit
- **Security**: bcryptjs for password hashing

### Frontend
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Styling**: TailwindCSS
- **State Management**: React Context API

### DevOps
- **Containerization**: Docker & Docker Compose
- **Development**: Hot reload with nodemon & Vite HMR

## 📋 Prerequisites

- Node.js (v18 or higher)
- MongoDB (v7.0 or higher)
- npm or yarn
- Docker & Docker Compose (optional)

## Quick Start

### Option 1: Local Development

#### 1. Clone the repository
```bash
git clone <repository-url>
cd flight-booking-system
```

#### 2. Setup Backend
```bash
cd server
npm install
```

Create `.env` file in `server/` directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/flight-booking
JWT_SECRET=flight-booking-secret-key-2024
NODE_ENV=development
```

Seed the database with flights:
```bash
npm run seed
```

Start the backend server:
```bash
npm run dev
```

Backend will run on `http://localhost:5000`

#### 3. Setup Frontend
```bash
cd ../client
npm install
npm run dev
```

Frontend will run on `http://localhost:3000`

### Option 2: Docker Setup

```bash
# Build and start all services
docker-compose up --build

# Run in detached mode
docker-compose up -d

# Stop all services
docker-compose down
```

After starting with Docker, seed the database:
```bash
docker exec -it flight-booking-server npm run seed
```

Access the application:
- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:5000`
- MongoDB: `mongodb://localhost:27017`

## Project Structure

```
flight-booking-system/
├── server/                      # Backend API
│   ├── src/
│   │   ├── config/             # Database configuration
│   │   ├── models/             # MongoDB models (User, Flight, Booking)
│   │   ├── routes/             # API routes (auth, flights, bookings)
│   │   ├── services/           # Business logic (pricing, PDF generation)
│   │   ├── middleware/         # Authentication middleware
│   │   ├── scripts/            # Database seeding script
│   │   └── server.ts           # Express app entry point
│   ├── package.json
│   ├── tsconfig.json
│   └── Dockerfile
├── client/                      # Frontend React app
│   ├── src/
│   │   ├── pages/              # Page components
│   │   │   ├── Auth.tsx        # Login/Register
│   │   │   ├── Flights.tsx     # Flight search & listing
│   │   │   ├── Booking.tsx     # Booking confirmation
│   │   │   └── BookingHistory.tsx
│   │   ├── context/            # Auth context for state management
│   │   ├── App.tsx             # Route configuration
│   │   └── main.tsx            # React entry point
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Flights
- `GET /api/flights/search` - Search flights (supports filters & sorting)
  - Query params: `departure_city`, `arrival_city`, `sort`
- `GET /api/flights/:flightId` - Get flight details with dynamic pricing

### Bookings
- `POST /api/bookings` - Create booking (returns PDF)
- `GET /api/bookings` - Get user booking history
- `GET /api/bookings/:pnr/ticket` - Download ticket PDF
- `GET /api/bookings/wallet/balance` - Get wallet balance

## Key Features Explained

### 1. Dynamic Pricing Engine

The pricing system tracks booking attempts per user-flight combination:

- **Tracking**: Records timestamp of each booking attempt
- **Surge Trigger**: 3+ attempts within 5 minutes → 10% price increase
- **Auto-Reset**: Price resets to base after 10 minutes
- **Visual Feedback**: UI shows surge indicator and attempt count

Implementation: In-memory Map with automatic cleanup (server/src/services/pricingService.ts)

### 2. Wallet System

- **Default Balance**: ₹50,000 for new users
- **Validation**: Checks sufficient balance before booking
- **Atomic Operations**: MongoDB transactions ensure consistency
- **Real-time Updates**: Frontend immediately reflects balance changes

### 3. PDF Ticket Generation

Generated tickets include:
- Unique PNR (Passenger Name Record)
- Passenger details
- Complete flight information (airline, flight ID, route)
- Departure & arrival times
- Final price paid
- Booking timestamp

### 4. Surge Pricing Indicators

The UI shows:
- Red badge when surge pricing is active
- Number of booking attempts
- Original vs. surged price comparison
- Visual warnings in booking flow

## 🧪 Testing the Application

### 1. Create Account
- Navigate to `http://localhost:3000/auth`
- Register with name, email, and password
- You'll receive ₹50,000 wallet balance

### 2. Search Flights
- Browse 15 pre-seeded flights
- Filter by departure/arrival cities
- Sort by price

### 3. Test Surge Pricing
- Select a flight and attempt to book it
- Cancel and try booking the same flight again
- After 3 attempts within 5 minutes, price increases by 10%
- Wait 10 minutes to see price reset

### 4. Complete Booking
- Confirm booking with sufficient wallet balance
- PDF ticket downloads automatically
- View booking in "My Bookings"

### 5. Booking History
- View all past bookings
- Re-download tickets anytime

## 🗄️ Database Schema

### Flight Collection
```javascript
{
  flight_id: String (unique),
  airline: String,
  departure_city: String,
  arrival_city: String,
  base_price: Number (2000-3000),
  departure_time: Date,
  arrival_time: Date,
  duration: String
}
```

### User Collection
```javascript
{
  email: String (unique),
  password: String (hashed),
  name: String,
  wallet_balance: Number (default: 50000)
}
```

### Booking Collection
```javascript
{
  pnr: String (unique),
  user_id: ObjectId,
  flight_id: String,
  passenger_name: String,
  final_price: Number,
  booking_date: Date,
  flight_details: {
    airline, departure_city, arrival_city,
    departure_time, arrival_time, duration
  }
}
```

## 🐛 Troubleshooting

### MongoDB Connection Issues
```bash
# Check if MongoDB is running
mongosh

# Restart MongoDB service (Windows)
net start MongoDB

# Restart MongoDB service (Linux/Mac)
sudo systemctl restart mongod
```

### Port Already in Use
```bash
# Kill process on port 5000 (Windows)
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Kill process on port 5000 (Linux/Mac)
lsof -ti:5000 | xargs kill -9
```

### Frontend Not Connecting to Backend
- Ensure backend is running on port 5000
- Check Vite proxy configuration in `client/vite.config.ts`
- Verify CORS is enabled in backend

## Production Deployment

### Environment Variables
Set these in production:
```env
NODE_ENV=production
JWT_SECRET=<strong-random-secret>
MONGODB_URI=<production-mongodb-uri>
```

### Build Commands
```bash
# Backend
cd server
npm run build
npm start

# Frontend
cd client
npm run build
# Serve the 'dist' folder with any static file server
```

## UI Screenshots

The application features:
- Clean gradient login/register page
- Modern flight cards with hover effects
- Responsive grid layouts
- Color-coded pricing (blue for normal, red for surge)
- Professional booking confirmation flow
- Organized booking history with download buttons

## Security Features

- Password hashing with bcryptjs
- JWT-based authentication
- Protected API routes with middleware
- Input validation
- Secure MongoDB connections

## License

This project is created for the XTechon Technical Assignment.

## Author

Developed as part of the Full-Stack Developer Technical Assignment
Name : Ram Chandra
---

## Assignment Checklist

-  Database-driven flight search (15 flights seeded)
-  Dynamic surge pricing (10% after 3 attempts in 5 minutes)
-  Price resets after 10 minutes
-  Wallet system (₹50,000 default balance)
-  Insufficient balance validation
-  PDF ticket generation with all required details
-  Booking history page
-  Re-download tickets
-  Bonus: JWT Authentication
-  Bonus: Search by cities
-  Bonus: Sorting & filtering
-  Bonus: Surge pricing indicators
-  Bonus: Responsive TailwindCSS UI
-  Bonus: Docker setup
-  Bonus: Professional code structure

**All requirements and bonus features implemented!**
