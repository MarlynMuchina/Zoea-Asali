import React, { useEffect, useState } from 'react';
import ProductSearch from '../components/ProductSearch';
import { productsAPI, cartAPI } from '../utils/api';
import { useAuth } from '../hooks/useAuth.jsx';

const categories = [
  'Bee Hives',
  'Hive Accessories',
  'Honey Products',
  'Special Offers'
];

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const { isAuthenticated, user } = useAuth();

  const handleSearch = async ({ query, category, minPrice, maxPrice }) => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (query) params.q = query;
      if (category) params.category = category;
      if (minPrice) params.minPrice = minPrice;
      if (maxPrice) params.maxPrice = maxPrice;
      
      const data = await productsAPI.getAll(params);
      // Filter out out-of-stock items for buyers
      const filteredProducts = user?.role === 'buyer' ? data.filter(product => product.stock > 0) : data;
      setProducts(filteredProducts);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError('');
      try {
        const params = category ? { category } : {};
        const data = await productsAPI.getAll(params);
        // Filter out out-of-stock items for buyers
        const filteredProducts = user?.role === 'buyer' ? data.filter(product => product.stock > 0) : data;
        setProducts(filteredProducts);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    
    fetchProducts();
  }, [category]);

  const handleAddToCart = async (productId) => {
    if (!isAuthenticated()) {
      setError('Please login to add items to cart');
      return;
    }
    
    try {
      await cartAPI.addItem(productId, 1);
      setSuccessMessage('Product added to cart successfully!');
      setError('');
      // Clear success message after 3 seconds
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError(err.message);
      setSuccessMessage('');
    }
  };

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Shop Products</h1>
      <ProductSearch onSearch={handleSearch} />
      
      <div className="mb-4 flex gap-2 flex-wrap">
        <button 
          onClick={() => setCategory('')} 
          className={`px-3 py-1 rounded ${!category ? 'bg-yellow-300' : 'bg-gray-200'}`}
        >
          All
        </button>
        {categories.map(cat => (
          <button 
            key={cat} 
            onClick={() => setCategory(cat)} 
            className={`px-3 py-1 rounded ${category === cat ? 'bg-yellow-300' : 'bg-gray-200'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {successMessage && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
          {successMessage}
        </div>
      )}

      {loading ? (
        <div className="flex justify-center items-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-400"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.length === 0 ? (
            <div className="col-span-full text-center py-8 text-gray-500">
              No products found
            </div>
          ) : (
            products.map(product => (
              <div key={product._id} className="bg-white p-4 rounded shadow hover:shadow-lg transition-shadow">
                <h2 className="font-bold text-lg">{product.name}</h2>
                <p className="text-sm text-gray-600">{product.category}</p>
                {product.description && (
                  <p className="text-sm text-gray-700 mt-1">{product.description}</p>
                )}
                <div className="mt-2 flex justify-between items-center">
                  <span className="text-lg font-semibold text-green-600">KES {product.price}</span>
                  {product.stock > 0 ? (
                    <span className="text-sm text-gray-500">Stock: {product.stock}</span>
                  ) : (
                    <span className="text-sm text-red-500">Out of Stock</span>
                  )}
                </div>
                {user?.role === 'buyer' && (
                  <button 
                    className={`mt-3 w-full px-3 py-2 rounded transition-colors ${
                      product.stock > 0 
                        ? 'bg-yellow-400 hover:bg-yellow-500 text-black' 
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                    onClick={() => handleAddToCart(product._id)}
                    disabled={product.stock <= 0}
                  >
                    {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                  </button>
                )}
                {!user && (
                  <button 
                    className="mt-3 w-full px-3 py-2 rounded bg-gray-200 text-gray-600 hover:bg-gray-300 transition-colors"
                    onClick={() => setError('Please login as a buyer to add items to cart')}
                  >
                    Login to Purchase
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
