import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AveragePredictionsProvider } from './frontend/TablePage/APC';
import Hero from './frontend/Hero/HeroComponent';
import SignUp from './frontend/components/signUpPage';
import Login from './frontend/components/login';
import Navbar from './frontend/Navbar/navbar';
import Footer from './frontend/Hero/Footer';
import Home from './frontend/HomePage/home';
import Watchlist from './frontend/WatchlistPage/watchlistPage';
import SavedFiles from './frontend/components/savedFiles';
import TablePage from './frontend/TablePage/tablePage';
import Dashboard from './frontend/Dashboard/index';
import VerificationPage from './frontend/components/verfication';
import AIAssistant from './frontend/AIAssistant/index';
import ProductDetail from './frontend/Dashboard/ProductDetail';
import { FiAlertTriangle } from 'react-icons/fi';

const ProtectedRoute = ({ children }) => {
  const user = sessionStorage.getItem('userEmail');
  return user ? children : <Navigate to="/login" replace />;
};

const PublicRoute = ({ children }) => {
  const user = sessionStorage.getItem('userEmail');
  return user ? <Navigate to="/home" replace /> : children;
};

const NotFound = () => (
  <div className="min-h-screen bg-[#050811] text-white flex flex-col items-center justify-center p-6 tech-grid">
    <div className="glass p-12 rounded-[3rem] text-center border-white/5 shadow-2xl">
      <FiAlertTriangle className="text-amber-500 text-7xl mx-auto mb-6 animate-pulse" />
      <h1 className="text-5xl font-black mb-4 font-outfit">404</h1>
      <p className="text-slate-400 text-xl mb-8">Oops! The page you're looking for has drifted into deep space.</p>
      <button 
        onClick={() => window.location.href = '/home'}
        className="px-10 py-4 bg-sky-500 hover:bg-sky-400 text-white font-bold rounded-2xl transition-all active:scale-95"
      >
        Return to Home Orbit
      </button>
    </div>
  </div>
);

export default function Routing() {
  return (
    <BrowserRouter>
      <AveragePredictionsProvider>
        <Routes>
          {/* Public Routes with Redirect if logged in */}
          <Route path="/" element={<PublicRoute><Hero /></PublicRoute>} />
          <Route path="/signup" element={<PublicRoute><SignUp /></PublicRoute>} />
          <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
          <Route path="/verification/:email" element={<VerificationPage />} />
          
          {/* Protected Routes */}
          <Route path="/home" element={<ProtectedRoute><Navbar /><Home /><Footer /></ProtectedRoute>} />
          <Route path="/home/table" element={<ProtectedRoute><Navbar /><TablePage /><Footer /></ProtectedRoute>} />
          <Route path="/watchlist" element={<ProtectedRoute><Navbar /><Watchlist /><Footer /></ProtectedRoute>} />
          <Route path="/savedfiles" element={<ProtectedRoute><Navbar /><SavedFiles /><Footer /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/product/:id" element={<ProtectedRoute><ProductDetail /></ProtectedRoute>} />
          <Route path="/ai-assistant" element={<ProtectedRoute><AIAssistant /></ProtectedRoute>} />

          {/* Fallback 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AveragePredictionsProvider>
    </BrowserRouter>
  );
}
