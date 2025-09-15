import React from 'react';
import { Link } from 'react-router-dom';

const Landing = () => (
  <div className="min-h-screen flex flex-col justify-center items-center bg-yellow-50">
    <div className="max-w-2xl p-8 bg-white rounded shadow text-center">
      <h1 className="text-4xl font-bold text-yellow-700 mb-4">Welcome to Zoea Asali</h1>
      <p className="mb-6 text-lg text-gray-700">Your one-stop shop for bee hives, honey products, and more. Join as a buyer or admin to get started!</p>
      <div className="flex flex-col md:flex-row gap-4 justify-center">
        <Link to="/register" className="bg-green-600 text-white px-6 py-3 rounded font-semibold hover:bg-green-700">Create Account</Link>
        <Link to="/login" className="bg-yellow-400 text-yellow-900 px-6 py-3 rounded font-semibold hover:bg-yellow-500">Login</Link>
        <Link to="/shop" className="bg-blue-600 text-white px-6 py-3 rounded font-semibold hover:bg-blue-700">Browse Shop</Link>
      </div>
      <div className="mt-8 text-left">
        <h2 className="text-xl font-bold mb-2">Platform Features</h2>
        <ul className="list-disc ml-6 text-gray-700">
          <li>Role-based dashboards for Buyers, Sellers, Admins</li>
          <li>Product catalog with search and filtering</li>
          <li>Secure authentication and registration</li>
          <li>Shopping cart and order management</li>
          <li>Seller product management (CRUD)</li>
          <li>Admin user, product, and order oversight</li>
        </ul>
      </div>
    </div>
  </div>
);

export default Landing;
