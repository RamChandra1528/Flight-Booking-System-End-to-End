import express, { Response } from 'express';
import Booking from '../models/Booking';
import Flight from '../models/Flight';
import User from '../models/User';
import { authenticate, AuthRequest } from '../middleware/auth';
import pricingService from '../services/pricingService';
import { generateTicketPDF } from '../services/pdfService';

const router = express.Router();

// Create booking
router.post('/', authenticate, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { flight_id, passenger_name } = req.body;
    const userId = req.userId!;

    // Get flight
    const flight = await Flight.findOne({ flight_id });
    if (!flight) {
      res.status(404).json({ message: 'Flight not found' });
      return;
    }

    // Record booking attempt
    pricingService.recordAttempt(userId, flight_id);

    // Calculate final price
    const finalPrice = pricingService.calculatePrice(userId, flight_id, flight.base_price);

    // Get user and check wallet balance
    const user = await User.findById(userId);
    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    if (user.wallet_balance < finalPrice) {
      res.status(400).json({
        message: 'Insufficient wallet balance',
        required: finalPrice,
        available: user.wallet_balance,
        shortfall: finalPrice - user.wallet_balance,
      });
      return;
    }

    // Deduct from wallet
    user.wallet_balance -= finalPrice;
    await user.save();

    // Generate PNR
    const pnr = `PNR${Date.now()}${Math.floor(Math.random() * 1000)}`;

    // Create booking
    const booking = new Booking({
      pnr,
      user_id: userId,
      flight_id: flight.flight_id,
      passenger_name,
      final_price: finalPrice,
      booking_date: new Date(),
      flight_details: {
        airline: flight.airline,
        departure_city: flight.departure_city,
        arrival_city: flight.arrival_city,
        departure_time: flight.departure_time,
        arrival_time: flight.arrival_time,
        duration: flight.duration,
      },
    });

    await booking.save();

    // Generate PDF
    const pdfBuffer = await generateTicketPDF(booking);

    // Send PDF as response
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=ticket-${pnr}.pdf`);
    res.send(pdfBuffer);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error instanceof Error ? error.message : 'Unknown error' });
  }
});

// Get user bookings
router.get('/', authenticate, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.userId!;
    const bookings = await Booking.find({ user_id: userId }).sort({ booking_date: -1 });

    res.json({
      bookings,
      count: bookings.length,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error instanceof Error ? error.message : 'Unknown error' });
  }
});

// Download ticket PDF
router.get('/:pnr/ticket', authenticate, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const booking = await Booking.findOne({ pnr: req.params.pnr, user_id: req.userId });

    if (!booking) {
      res.status(404).json({ message: 'Booking not found' });
      return;
    }

    const pdfBuffer = await generateTicketPDF(booking);

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=ticket-${booking.pnr}.pdf`);
    res.send(pdfBuffer);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error instanceof Error ? error.message : 'Unknown error' });
  }
});

// Get wallet balance
router.get('/wallet/balance', authenticate, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    res.json({
      wallet_balance: user.wallet_balance,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error instanceof Error ? error.message : 'Unknown error' });
  }
});

export default router;
