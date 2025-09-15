import React from 'react';
import BuyerCart from '../components/BuyerCart';
import BuyerOrders from '../components/BuyerOrders';

const BuyerDashboard = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Buyer Dashboard</h1>
      <div className="mb-8">
        <BuyerCart />
      </div>
      <div className="mb-8">
        <BuyerOrders />
      </div>
    </div>
  );
};

export default BuyerDashboard;
