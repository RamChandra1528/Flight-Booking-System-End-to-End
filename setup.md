# Quick Setup Guide

## Prerequisites Check

Before starting, ensure you have:
- Node.js v18+ installed: `node --version`
- MongoDB installed and running: `mongosh --version`
- npm or yarn: `npm --version`

## Setup Steps

### 1. Install Backend Dependencies
```powershell
cd server
npm install
```

### 2. Install Frontend Dependencies
```powershell
cd ../client
npm install
```

### 3. Start MongoDB (if not running)

**Windows:**
```powershell
net start MongoDB
```

**Linux/Mac:**
```bash
sudo systemctl start mongod
```

**Or use Docker:**
```powershell
docker run -d -p 27017:27017 --name mongodb mongo:7.0
```

### 4. Seed the Database
```powershell
cd ../server
npm run seed
```

You should see: `Successfully seeded 15 flights`

### 5. Start Backend Server (Terminal 1)
```powershell
cd server
npm run dev
```

Server will start on `http://localhost:5000`

### 6. Start Frontend (Terminal 2)
```powershell
cd client
npm run dev
```

Frontend will start on `http://localhost:3000`

## Test the Application

1. Open browser: `http://localhost:3000`
2. Click "Register" and create account
3. Search for flights
4. Try booking a flight 3 times to trigger surge pricing
5. Complete a booking and download your ticket
6. View booking history

## Docker Alternative

If you prefer Docker:

```powershell
docker-compose up --build
```

Then seed the database:
```powershell
docker exec -it flight-booking-server npm run seed
```

## Troubleshooting

### MongoDB not starting
```powershell
# Check if port 27017 is in use
netstat -ano | findstr :27017
```

### Port already in use
```powershell
# Backend port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Frontend port 3000
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Cannot connect to backend
- Check if backend is running on port 5000
- Verify MongoDB is running
- Check console for errors

## Default Test Credentials

After registration, you'll get:
- Wallet Balance: ₹50,000
- All flights are searchable
- 15 flights available across major Indian cities

## Features to Test

1. **Authentication**: Register → Login → Logout
2. **Flight Search**: Filter by cities, sort by price
3. **Dynamic Pricing**: Book same flight 3 times within 5 minutes
4. **Wallet**: Check balance, insufficient balance validation
5. **PDF Download**: Complete booking, download ticket
6. **Booking History**: View all bookings, re-download tickets

---

