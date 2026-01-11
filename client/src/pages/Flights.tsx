import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

interface Flight {
  _id: string;
  flight_id: string;
  airline: string;
  departure_city: string;
  arrival_city: string;
  base_price: number;
  current_price: number;
  is_surge: boolean;
  attempts_count: number;
  departure_time: string;
  arrival_time: string;
  duration: string;
}

const Flights: React.FC = () => {
  const [flights, setFlights] = useState<Flight[]>([]);
  const [loading, setLoading] = useState(true);
  const [departureCity, setDepartureCity] = useState('');
  const [arrivalCity, setArrivalCity] = useState('');
  const [sortBy, setSortBy] = useState('');
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const fetchFlights = async () => {
    setLoading(true);
    try {
      const params: any = {};
      if (departureCity) params.departure_city = departureCity;
      if (arrivalCity) params.arrival_city = arrivalCity;
      if (sortBy) params.sort = sortBy;

      const response = await axios.get('/api/flights/search', { params });
      setFlights(response.data.flights);
    } catch (error) {
      console.error('Error fetching flights:', error);
      alert('Error loading flights. Please check if the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFlights();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchFlights();
  };

  const handleBooking = (flightId: string) => {
    navigate(`/booking/${flightId}`);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <nav className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-4 shadow-xl backdrop-blur-sm">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Flight Booking System</h1>
          <div className="flex items-center gap-4">
            <div className="text-sm">
              <p className="font-semibold">{user?.name}</p>
              <p className="text-blue-200">Wallet: ₹{user?.wallet_balance.toLocaleString('en-IN')}</p>
            </div>
            <button
              onClick={() => navigate('/bookings')}
              className="bg-blue-500 hover:bg-blue-700 px-4 py-2 rounded"
            >
              My Bookings
            </button>
            <button
              onClick={logout}
              className="bg-red-500 hover:bg-red-700 px-4 py-2 rounded"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Search Section */}
      <div className="container mx-auto mt-8 px-4">
        <div className="bg-white rounded-xl shadow-xl p-6 mb-8 border border-gray-200">
          <h2 className="text-2xl font-bold mb-4">Search Flights</h2>
          <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Departure City
              </label>
              <input
                type="text"
                value={departureCity}
                onChange={(e) => setDepartureCity(e.target.value)}
                placeholder="e.g., Delhi"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Arrival City
              </label>
              <input
                type="text"
                value={arrivalCity}
                onChange={(e) => setArrivalCity(e.target.value)}
                placeholder="e.g., Mumbai"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Default</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition"
              >
                Search
              </button>
            </div>
          </form>
        </div>

        {/* Flights List */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">Loading flights...</p>
          </div>
        ) : flights.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">No flights found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {flights.map((flight) => (
              <div
                key={flight._id}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100"
              >
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
                  <div>
                    <p className="text-sm text-gray-500">Airline</p>
                    <p className="font-bold text-lg">{flight.airline}</p>
                    <p className="text-sm text-gray-600">{flight.flight_id}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Departure</p>
                    <p className="font-semibold">{flight.departure_city}</p>
                    <p className="text-sm text-gray-600">{formatDate(flight.departure_time)}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Duration</p>
                    <p className="font-semibold">{flight.duration}</p>
                    <p className="text-sm text-gray-600">→</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Arrival</p>
                    <p className="font-semibold">{flight.arrival_city}</p>
                    <p className="text-sm text-gray-600">{formatDate(flight.arrival_time)}</p>
                  </div>
                  <div className="text-right">
                    <div className="mb-2">
                      {flight.is_surge && (
                        <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded">
                          Surge Pricing! ({flight.attempts_count} attempts)
                        </span>
                      )}
                    </div>
                    <p className="text-2xl font-bold text-blue-600">
                      ₹{flight.current_price.toLocaleString('en-IN')}
                    </p>
                    {flight.is_surge && (
                      <p className="text-sm text-gray-500 line-through">
                        ₹{flight.base_price.toLocaleString('en-IN')}
                      </p>
                    )}
                    <button
                      onClick={() => handleBooking(flight.flight_id)}
                      className="mt-3 w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Flights;
