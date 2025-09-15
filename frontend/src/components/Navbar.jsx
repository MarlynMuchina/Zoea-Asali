import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.jsx';

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-yellow-100 shadow mb-4">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        <Link to="/" className="text-2xl font-bold text-yellow-800 hover:text-yellow-900">
          🐝 Zoea Asali
        </Link>
        
        <div className="flex items-center space-x-6">
          <Link to="/shop" className="text-gray-700 hover:text-yellow-800 font-medium">
            Shop
          </Link>
          
          {isAuthenticated() && (
            <>
              <Link to="/cart" className="text-gray-700 hover:text-yellow-800 font-medium">
                Cart
              </Link>
              <Link to="/order-history" className="text-gray-700 hover:text-yellow-800 font-medium">
                Orders
              </Link>
            </>
          )}

          {user?.role === 'buyer' && (
            <Link to="/buyer-dashboard" className="text-blue-600 hover:text-blue-800 font-medium">
              Dashboard
            </Link>
          )}
          
          
          {user?.role === 'admin' && (
            <Link to="/admin-dashboard" className="text-red-600 hover:text-red-800 font-medium">
              Admin Panel
            </Link>
          )}

          {!isAuthenticated() ? (
            <div className="flex items-center space-x-3">
              <Link 
                to="/login" 
                className="text-gray-700 hover:text-yellow-800 font-medium"
              >
                Login
              </Link>
              <Link 
                to="/register" 
                className="bg-yellow-400 hover:bg-yellow-500 text-black px-4 py-2 rounded-lg font-medium transition-colors"
              >
                Sign Up
              </Link>
            </div>
          ) : (
            <div className="flex items-center space-x-3">
              <span className="text-gray-600">Welcome, {user?.name}</span>
              <button 
                onClick={handleLogout} 
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
