import React, { useEffect, useState } from 'react';
import { ordersAPI } from '../utils/api';

const BuyerOrders = () => {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchOrders() {
      try {
        const data = await ordersAPI.getAll();
        setOrders(data);
      } catch (err) {
        setError(err.message);
      }
    }
    fetchOrders();
  }, []);

  return (
    <div>
      <h2 className="text-lg font-semibold mb-2">Your Orders</h2>
      {error && <div className="text-red-500 mb-2">{error}</div>}
      <ul className="divide-y">
        {orders.map(order => (
          <li key={order._id} className="py-2">
            <div>Order #{order._id} - Status: {order.status}</div>
            <ul className="ml-4">
              {order.items.map(item => (
                <li key={item.productId}>{item.name} x {item.quantity} ({item.price})</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BuyerOrders;
