import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Flight from '../models/Flight';

dotenv.config();

const flightsData = [
  {
    flight_id: 'AI101',
    airline: 'Air India',
    departure_city: 'Delhi',
    arrival_city: 'Mumbai',
    base_price: 2500,
    departure_time: new Date('2024-06-15T06:00:00'),
    arrival_time: new Date('2024-06-15T08:15:00'),
    duration: '2h 15m',
  },
  {
    flight_id: 'SG202',
    airline: 'SpiceJet',
    departure_city: 'Mumbai',
    arrival_city: 'Bangalore',
    base_price: 2200,
    departure_time: new Date('2024-06-15T09:30:00'),
    arrival_time: new Date('2024-06-15T11:00:00'),
    duration: '1h 30m',
  },
  {
    flight_id: 'IG303',
    airline: 'IndiGo',
    departure_city: 'Bangalore',
    arrival_city: 'Chennai',
    base_price: 2000,
    departure_time: new Date('2024-06-15T12:00:00'),
    arrival_time: new Date('2024-06-15T13:00:00'),
    duration: '1h',
  },
  {
    flight_id: 'UK404',
    airline: 'Vistara',
    departure_city: 'Chennai',
    arrival_city: 'Kolkata',
    base_price: 2800,
    departure_time: new Date('2024-06-15T14:30:00'),
    arrival_time: new Date('2024-06-15T16:45:00'),
    duration: '2h 15m',
  },
  {
    flight_id: 'AI505',
    airline: 'Air India',
    departure_city: 'Kolkata',
    arrival_city: 'Delhi',
    base_price: 2600,
    departure_time: new Date('2024-06-15T17:00:00'),
    arrival_time: new Date('2024-06-15T19:30:00'),
    duration: '2h 30m',
  },
  {
    flight_id: 'SG606',
    airline: 'SpiceJet',
    departure_city: 'Delhi',
    arrival_city: 'Hyderabad',
    base_price: 2400,
    departure_time: new Date('2024-06-15T07:30:00'),
    arrival_time: new Date('2024-06-15T09:45:00'),
    duration: '2h 15m',
  },
  {
    flight_id: 'IG707',
    airline: 'IndiGo',
    departure_city: 'Hyderabad',
    arrival_city: 'Pune',
    base_price: 2100,
    departure_time: new Date('2024-06-15T10:15:00'),
    arrival_time: new Date('2024-06-15T11:30:00'),
    duration: '1h 15m',
  },
  {
    flight_id: 'UK808',
    airline: 'Vistara',
    departure_city: 'Pune',
    arrival_city: 'Ahmedabad',
    base_price: 2300,
    departure_time: new Date('2024-06-15T13:00:00'),
    arrival_time: new Date('2024-06-15T14:15:00'),
    duration: '1h 15m',
  },
  {
    flight_id: 'AI909',
    airline: 'Air India',
    departure_city: 'Ahmedabad',
    arrival_city: 'Jaipur',
    base_price: 2700,
    departure_time: new Date('2024-06-15T15:30:00'),
    arrival_time: new Date('2024-06-15T16:45:00'),
    duration: '1h 15m',
  },
  {
    flight_id: 'SG1010',
    airline: 'SpiceJet',
    departure_city: 'Jaipur',
    arrival_city: 'Mumbai',
    base_price: 2900,
    departure_time: new Date('2024-06-15T18:00:00'),
    arrival_time: new Date('2024-06-15T20:00:00'),
    duration: '2h',
  },
  {
    flight_id: 'IG1111',
    airline: 'IndiGo',
    departure_city: 'Mumbai',
    arrival_city: 'Goa',
    base_price: 2150,
    departure_time: new Date('2024-06-15T08:30:00'),
    arrival_time: new Date('2024-06-15T09:45:00'),
    duration: '1h 15m',
  },
  {
    flight_id: 'UK1212',
    airline: 'Vistara',
    departure_city: 'Goa',
    arrival_city: 'Bangalore',
    base_price: 2050,
    departure_time: new Date('2024-06-15T11:00:00'),
    arrival_time: new Date('2024-06-15T12:15:00'),
    duration: '1h 15m',
  },
  {
    flight_id: 'AI1313',
    airline: 'Air India',
    departure_city: 'Bangalore',
    arrival_city: 'Kochi',
    base_price: 2350,
    departure_time: new Date('2024-06-15T14:00:00'),
    arrival_time: new Date('2024-06-15T15:15:00'),
    duration: '1h 15m',
  },
  {
    flight_id: 'SG1414',
    airline: 'SpiceJet',
    departure_city: 'Kochi',
    arrival_city: 'Chennai',
    base_price: 2450,
    departure_time: new Date('2024-06-15T16:30:00'),
    arrival_time: new Date('2024-06-15T17:45:00'),
    duration: '1h 15m',
  },
  {
    flight_id: 'IG1515',
    airline: 'IndiGo',
    departure_city: 'Chennai',
    arrival_city: 'Visakhapatnam',
    base_price: 2550,
    departure_time: new Date('2024-06-15T19:00:00'),
    arrival_time: new Date('2024-06-15T20:15:00'),
    duration: '1h 15m',
  },
];

const seedFlights = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/flight-booking');
    console.log('Connected to MongoDB');

    // Clear existing flights
    await Flight.deleteMany({});
    console.log('Cleared existing flights');

    // Insert new flights
    await Flight.insertMany(flightsData);
    console.log(`Successfully seeded ${flightsData.length} flights`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding flights:', error);
    process.exit(1);
  }
};

seedFlights();
