import React, { useEffect, useState } from 'react';
import { cartAPI } from '../utils/api';

const BuyerCart = () => {
  const [cart, setCart] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchCart() {
      try {
        const data = await cartAPI.get();
        setCart(data);
      } catch (err) {
        setError(err.message);
      }
    }
    fetchCart();
  }, []);

  if (error) return <div className="text-red-500">{error}</div>;
  if (!cart) return <div>Loading cart...</div>;

  return (
    <div>
      <h2 className="text-lg font-semibold mb-2">Your Cart</h2>
      <ul className="divide-y">
        {cart.items.map(item => (
          <li key={item.productId} className="py-2">
            {item.name} x {item.quantity} ({item.price})
          </li>
        ))}
      </ul>
      <div className="mt-2 font-bold">Total: KES {cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0)}</div>
    </div>
  );
};

export default BuyerCart;
