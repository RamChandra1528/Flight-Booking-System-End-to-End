import React from 'react';
import { useNavigate } from 'react-router-dom';

const Landing: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white opacity-10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-400 opacity-10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-purple-400 opacity-10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Cloud-like decorations */}
      <div className="absolute top-40 left-20 w-32 h-16 bg-white opacity-20 rounded-full blur-xl"></div>
      <div className="absolute top-60 right-40 w-40 h-20 bg-white opacity-15 rounded-full blur-xl"></div>
      <div className="absolute bottom-40 left-60 w-36 h-18 bg-white opacity-20 rounded-full blur-xl"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        {/* Airplane Icon/Illustration */}
        <div className="mb-8 animate-bounce">
          <svg
            className="w-24 h-24 text-white drop-shadow-2xl"
            fill="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
          </svg>
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl font-bold text-white text-center mb-4 drop-shadow-2xl">
          Flight Booking System
        </h1>

        <p className="text-xl md:text-2xl text-blue-100 text-center mb-8 max-w-2xl drop-shadow-lg">
          Book your flights with ease. Smart pricing, instant booking, and digital tickets.
        </p>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-4xl">
          <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded-xl p-6 text-center hover:bg-opacity-30 transition-all duration-300 transform hover:scale-105">
            <div className="text-4xl mb-3">✈️</div>
            <h3 className="text-lg font-semibold text-white mb-2">15+ Flights</h3>
            <p className="text-blue-100 text-sm">Browse flights across major Indian cities</p>
          </div>

          <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded-xl p-6 text-center hover:bg-opacity-30 transition-all duration-300 transform hover:scale-105">
            <div className="text-4xl mb-3">💳</div>
            <h3 className="text-lg font-semibold text-white mb-2">₹50,000 Wallet</h3>
            <p className="text-blue-100 text-sm">Start with a generous wallet balance</p>
          </div>

          <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded-xl p-6 text-center hover:bg-opacity-30 transition-all duration-300 transform hover:scale-105">
            <div className="text-4xl mb-3">📄</div>
            <h3 className="text-lg font-semibold text-white mb-2">Digital Tickets</h3>
            <p className="text-blue-100 text-sm">Download PDF tickets instantly</p>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <button
            onClick={() => navigate('/auth')}
            className="px-8 py-4 bg-white text-blue-600 font-bold text-lg rounded-full shadow-2xl hover:shadow-white/50 hover:scale-105 transition-all duration-300"
          >
            Get Started
          </button>
          <button
            onClick={() => navigate('/auth')}
            className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold text-lg rounded-full hover:bg-white hover:text-blue-600 transition-all duration-300"
          >
            Sign In
          </button>
        </div>

        {/* Features List */}
        <div className="text-center text-white text-sm space-y-2 opacity-90">
          <p>✨ Dynamic Surge Pricing • 🔒 Secure Authentication • 💼 Wallet Management</p>
          <p>📊 Booking History • 🎯 Smart Filters • 📱 Responsive Design</p>
        </div>
      </div>

      {/* Floating Animation Styles */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .delay-1000 {
          animation-delay: 1s;
        }
        .delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>
  );
};

export default Landing;
