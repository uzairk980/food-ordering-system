import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    
    // AuthContext se result le rahe hain
    const result = login(email, password);

    // Safety check taake 'undefined' error na aaye
    if (result && result.success) {
      navigate(result.role === 'admin' ? '/admin' : '/');
    } else {
      alert(result ? result.message : "Invalid credentials. Please try again.");
    }
  };

  return (
    <div className="container">
      <div className="food-card" style={{ 
        maxWidth: '400px', 
        margin: '80px auto', 
        padding: '40px',
        boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
        borderRadius: '15px'
      }}>
        <h2 style={{ textAlign: 'center', marginBottom: '10px', color: 'var(--primary)' }}>Welcome Back</h2>
        <p style={{ textAlign: 'center', color: '#666', marginBottom: '30px' }}>Experience premium dining at home.</p>
        
        <form onSubmit={handleLogin} className="form-group">
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Email Address</label>
            <input 
              type="email" 
              className="form-group input" 
              placeholder="name@example.com"
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
              style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd' }}
            />
          </div>

          <div style={{ marginBottom: '25px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Password</label>
            <input 
              type="password" 
              className="form-group input" 
              placeholder="Enter your password"
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
              style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd' }}
            />
          </div>

          <button className="btn" type="submit" style={{ width: '100%', padding: '12px', fontSize: '1rem' }}>
            Sign In
          </button>
        </form>

        {/* --- SIGNUP REDIRECT OPTION --- */}
        <div style={{ 
          marginTop: '25px', 
          textAlign: 'center', 
          borderTop: '1px solid #eee', 
          paddingTop: '20px' 
        }}>
          <span style={{ color: '#666' }}>Don't have an account?</span>
          <Link to="/signup" style={{ 
            color: 'var(--primary)', 
            fontWeight: 'bold', 
            marginLeft: '8px', 
            textDecoration: 'none' 
          }}>
            Create Account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;