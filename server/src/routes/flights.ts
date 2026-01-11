import express, { Response } from 'express';
import Flight from '../models/Flight';
import { authenticate, AuthRequest } from '../middleware/auth';
import pricingService from '../services/pricingService';

const router = express.Router();

// Search flights (returns 10 flights)
router.get('/search', authenticate, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { departure_city, arrival_city, sort } = req.query;

    // Build query
    const query: any = {};
    if (departure_city) {
      query.departure_city = { $regex: departure_city, $options: 'i' };
    }
    if (arrival_city) {
      query.arrival_city = { $regex: arrival_city, $options: 'i' };
    }

    // Get flights
    let flights = await Flight.find(query).limit(10);

    // Apply dynamic pricing
    const userId = req.userId!;
    const flightsWithPricing = flights.map(flight => {
      const currentPrice = pricingService.calculatePrice(userId, flight.flight_id, flight.base_price);
      const surgeInfo = pricingService.getSurgeInfo(userId, flight.flight_id);
      
      return {
        ...flight.toObject(),
        current_price: currentPrice,
        is_surge: surgeInfo.isSurge,
        attempts_count: surgeInfo.attemptsCount,
      };
    });

    // Sort if requested
    if (sort === 'price_asc') {
      flightsWithPricing.sort((a, b) => a.current_price - b.current_price);
    } else if (sort === 'price_desc') {
      flightsWithPricing.sort((a, b) => b.current_price - a.current_price);
    }

    res.json({
      flights: flightsWithPricing,
      count: flightsWithPricing.length,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error instanceof Error ? error.message : 'Unknown error' });
  }
});

// Get flight by ID with dynamic pricing
router.get('/:flightId', authenticate, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const flight = await Flight.findOne({ flight_id: req.params.flightId });

    if (!flight) {
      res.status(404).json({ message: 'Flight not found' });
      return;
    }

    const userId = req.userId!;
    const currentPrice = pricingService.calculatePrice(userId, flight.flight_id, flight.base_price);
    const surgeInfo = pricingService.getSurgeInfo(userId, flight.flight_id);

    res.json({
      ...flight.toObject(),
      current_price: currentPrice,
      is_surge: surgeInfo.isSurge,
      attempts_count: surgeInfo.attemptsCount,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error instanceof Error ? error.message : 'Unknown error' });
  }
});

export default router;
