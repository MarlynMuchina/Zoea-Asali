import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.jsx';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('buyer');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const { signup, login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await signup({ name, email, password, role });
      // Auto-login after registration
      const loginData = await login({ email, password });
      // Redirect based on role
      if (loginData.user.role === 'buyer') {
        navigate('/buyer-dashboard');
      } else if (loginData.user.role === 'admin') {
        navigate('/admin-dashboard');
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded shadow">
      <h2 className="text-xl font-bold mb-4">Register</h2>
      {error && <div className="text-red-500 mb-2">{error}</div>}
      <form onSubmit={handleSubmit}>
        <input className="w-full mb-2 p-2 border rounded" type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
        <input className="w-full mb-2 p-2 border rounded" type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
        <input className="w-full mb-2 p-2 border rounded" type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
        <select className="w-full mb-4 p-2 border rounded" value={role} onChange={e => setRole(e.target.value)}>
          <option value="buyer">Buyer</option>
          <option value="admin">Admin</option>
        </select>
        <button className="w-full bg-blue-600 text-white py-2 rounded" type="submit">Register</button>
      </form>
    </div>
  );
};

export default Register;
