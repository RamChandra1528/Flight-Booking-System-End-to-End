import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

interface Flight {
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

const Booking: React.FC = () => {
  const { flightId } = useParams<{ flightId: string }>();
  const [flight, setFlight] = useState<Flight | null>(null);
  const [passengerName, setPassengerName] = useState('');
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);
  const [error, setError] = useState('');
  const { user, updateWalletBalance } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFlight = async () => {
      try {
        const response = await axios.get(`/api/flights/${flightId}`);
        setFlight(response.data);
        if (user) {
          setPassengerName(user.name);
        }
      } catch (err) {
        setError('Failed to load flight details');
      } finally {
        setLoading(false);
      }
    };

    fetchFlight();
  }, [flightId, user]);

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setBooking(true);

    try {
      const response = await axios.post(
        '/api/bookings',
        {
          flight_id: flightId,
          passenger_name: passengerName,
        },
        {
          responseType: 'blob',
        }
      );

      // Update wallet balance
      if (flight && user) {
        updateWalletBalance(user.wallet_balance - flight.current_price);
      }

      // Download PDF
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `ticket-${Date.now()}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();

      alert('Booking successful! Your ticket has been downloaded.');
      navigate('/bookings');
    } catch (err: any) {
      if (err.response && err.response.data instanceof Blob) {
        const text = await err.response.data.text();
        const errorData = JSON.parse(text);
        setError(errorData.message || 'Booking failed');
      } else {
        setError(err.response?.data?.message || 'Booking failed');
      }
    } finally {
      setBooking(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-IN', {
      weekday: 'long',
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <p className="text-xl text-gray-600">Loading flight details...</p>
      </div>
    );
  }

  if (!flight) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600 mb-4">Flight not found</p>
          <button
            onClick={() => navigate('/flights')}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Back to Flights
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-blue-600 text-white p-4 shadow-lg">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Complete Your Booking</h1>
          <button
            onClick={() => navigate('/flights')}
            className="bg-blue-500 hover:bg-blue-700 px-4 py-2 rounded"
          >
            Back to Flights
          </button>
        </div>
      </nav>

      <div className="container mx-auto mt-8 px-4 max-w-4xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Flight Details */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold mb-6">Flight Details</h2>

              <div className="space-y-4">
                <div className="flex justify-between items-center pb-4 border-b">
                  <div>
                    <p className="text-sm text-gray-500">Airline</p>
                    <p className="text-xl font-bold">{flight.airline}</p>
                    <p className="text-sm text-gray-600">{flight.flight_id}</p>
                  </div>
                  {flight.is_surge && (
                    <span className="bg-red-100 text-red-800 text-xs px-3 py-1 rounded">
                      Surge Pricing ({flight.attempts_count} attempts)
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-6 py-4 border-b">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Departure</p>
                    <p className="text-lg font-semibold">{flight.departure_city}</p>
                    <p className="text-sm text-gray-600">{formatDate(flight.departure_time)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Arrival</p>
                    <p className="text-lg font-semibold">{flight.arrival_city}</p>
                    <p className="text-sm text-gray-600">{formatDate(flight.arrival_time)}</p>
                  </div>
                </div>

                <div className="py-4">
                  <p className="text-sm text-gray-500 mb-1">Duration</p>
                  <p className="text-lg font-semibold">{flight.duration}</p>
                </div>
              </div>
            </div>

            {/* Passenger Details Form */}
            <div className="bg-white rounded-lg shadow-md p-6 mt-6">
              <h2 className="text-2xl font-bold mb-6">Passenger Details</h2>
              <form onSubmit={handleBooking}>
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={passengerName}
                    onChange={(e) => setPassengerName(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                {error && (
                  <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={booking}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50"
                >
                  {booking ? 'Processing...' : 'Confirm Booking'}
                </button>
              </form>
            </div>
          </div>

          {/* Price Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
              <h2 className="text-xl font-bold mb-4">Price Summary</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Base Fare</span>
                  <span className="font-semibold">
                    ₹{flight.base_price.toLocaleString('en-IN')}
                  </span>
                </div>

                {flight.is_surge && (
                  <div className="flex justify-between text-red-600">
                    <span>Surge Charge (10%)</span>
                    <span className="font-semibold">
                      ₹{(flight.current_price - flight.base_price).toLocaleString('en-IN')}
                    </span>
                  </div>
                )}

                <div className="border-t pt-3 flex justify-between text-lg">
                  <span className="font-bold">Total Amount</span>
                  <span className="font-bold text-blue-600">
                    ₹{flight.current_price.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-2">Your Wallet Balance</p>
                <p className="text-2xl font-bold text-green-600">
                  ₹{user?.wallet_balance.toLocaleString('en-IN')}
                </p>
                {user && user.wallet_balance < flight.current_price && (
                  <p className="text-sm text-red-600 mt-2">
                    Insufficient balance. Need ₹{(flight.current_price - user.wallet_balance).toLocaleString('en-IN')} more.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
