import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

interface Booking {
  _id: string;
  pnr: string;
  flight_id: string;
  passenger_name: string;
  final_price: number;
  booking_date: string;
  flight_details: {
    airline: string;
    departure_city: string;
    arrival_city: string;
    departure_time: string;
    arrival_time: string;
    duration: string;
  };
}

const BookingHistory: React.FC = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await axios.get('/api/bookings');
        setBookings(response.data.bookings);
      } catch (error) {
        console.error('Error fetching bookings:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const handleDownloadTicket = async (pnr: string) => {
    try {
      const response = await axios.get(`/api/bookings/${pnr}/ticket`, {
        responseType: 'blob',
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `ticket-${pnr}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error('Error downloading ticket:', error);
      alert('Failed to download ticket');
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <nav className="bg-blue-600 text-white p-4 shadow-lg">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">My Bookings</h1>
          <div className="flex items-center gap-4">
            <div className="text-sm">
              <p className="font-semibold">{user?.name}</p>
              <p className="text-blue-200">Wallet: ₹{user?.wallet_balance.toLocaleString('en-IN')}</p>
            </div>
            <button
              onClick={() => navigate('/flights')}
              className="bg-blue-500 hover:bg-blue-700 px-4 py-2 rounded"
            >
              Search Flights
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

      <div className="container mx-auto mt-8 px-4">
        {loading ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">Loading bookings...</p>
          </div>
        ) : bookings.length === 0 ? (
          <div className="text-center py-12">
            <div className="bg-white rounded-lg shadow-md p-8 max-w-md mx-auto">
              <p className="text-xl text-gray-600 mb-4">No bookings found</p>
              <p className="text-gray-500 mb-6">Start by searching for flights</p>
              <button
                onClick={() => navigate('/flights')}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
              >
                Search Flights
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {bookings.map((booking) => (
              <div
                key={booking._id}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition"
              >
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">PNR</p>
                    <p className="font-bold text-lg text-blue-600">{booking.pnr}</p>
                    <p className="text-sm text-gray-600 mt-1">
                      Booked: {formatDate(booking.booking_date)}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">Flight Details</p>
                    <p className="font-bold">{booking.flight_details.airline}</p>
                    <p className="text-sm text-gray-600">{booking.flight_id}</p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">Route</p>
                    <p className="font-semibold">
                      {booking.flight_details.departure_city} → {booking.flight_details.arrival_city}
                    </p>
                    <p className="text-sm text-gray-600">
                      Departure: {formatDate(booking.flight_details.departure_time)}
                    </p>
                    <p className="text-sm text-gray-600">
                      Duration: {booking.flight_details.duration}
                    </p>
                  </div>

                  <div className="flex flex-col justify-between">
                    <div>
                      <p className="text-sm text-gray-500">Passenger</p>
                      <p className="font-semibold">{booking.passenger_name}</p>
                      <p className="text-lg font-bold text-green-600 mt-2">
                        ₹{booking.final_price.toLocaleString('en-IN')}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDownloadTicket(booking.pnr)}
                      className="mt-4 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition"
                    >
                      Download Ticket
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

export default BookingHistory;
