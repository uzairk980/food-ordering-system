import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const [formData, setFormData] = useState({ email: '', password: '', name: '' });
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    const result = signup({ ...formData, role: 'user' });

    if (result.success) {
      alert("Account created successfully!");
      navigate('/login');
    } else {
      alert(result.message);
    }
  };

  return (
    <div className="container">
      <div className="food-card" style={{ maxWidth: '400px', margin: '50px auto', padding: '30px' }}>
        <h2>Signup</h2>
        <form onSubmit={handleSignup} className="form-group">
          <label>Full Name</label>
          <input type="text" className="form-group input" onChange={(e) => setFormData({...formData, name: e.target.value})} required />
          <label>Email</label>
          <input type="email" className="form-group input" onChange={(e) => setFormData({...formData, email: e.target.value})} required />
          <label>Password</label>
          <input type="password" className="form-group input" onChange={(e) => setFormData({...formData, password: e.target.value})} required />
          <button className="btn" type="submit">Register</button>
        </form>
      </div>
    </div>
  );
};

export default Signup;