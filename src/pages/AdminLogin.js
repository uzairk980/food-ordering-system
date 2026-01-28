import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, signup } = useAuth(); // signup bhi nikaal liya safety ke liye
  const navigate = useNavigate();

  const handleAdminAuth = (e) => {
    e.preventDefault();

    // 1. Strict Hardcoded Credentials
    const ADMIN_EMAIL = "admin@foodie.com";
    const ADMIN_PASS = "admin123";

    if (email === ADMIN_EMAIL && password === ADMIN_PASS) {
      
      // 2. Pehle check karein ke admin database mein hai ya nahi, warna add kar dein
      // Taake login function undefined error na de
      signup({ 
        email: ADMIN_EMAIL, 
        password: ADMIN_PASS, 
        name: 'System Admin', 
        role: 'admin' 
      });

      // 3. Ab login call karein
      const result = login(email, password);

      if (result && result.success) {
        navigate('/admin');
      } else {
        alert("System Error: Admin session could not be established.");
      }
    } else {
      alert("Unauthorized: Only official FoodieApp administrators can access this portal.");
    }
  };

  return (
    <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <div className="food-card" style={{ 
        maxWidth: '400px', 
        width: '100%',
        padding: '40px', 
        borderTop: '8px solid #000', 
        borderRadius: '15px',
        boxShadow: '0 15px 35px rgba(0,0,0,0.2)' 
      }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h2 style={{ margin: '0', color: '#000', fontSize: '1.8rem' }}>Admin Portal</h2>
          <p style={{ color: '#666', fontSize: '0.9rem' }}>Secure Management Access</p>
        </div>

        <form onSubmit={handleAdminAuth} className="form-group">
          <div style={{ marginBottom: '15px' }}>
            <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '5px' }}>Admin ID</label>
            <input 
              type="email" 
              className="form-group input" 
              placeholder="admin@foodieapp.com" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
              style={{ width: '100%', padding: '12px', border: '1px solid #ccc', borderRadius: '8px' }}
            />
          </div>

          <div style={{ marginBottom: '25px' }}>
            <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '5px' }}>Access Key</label>
            <input 
              type="password" 
              className="form-group input" 
              placeholder="••••••••" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
              style={{ width: '100%', padding: '12px', border: '1px solid #ccc', borderRadius: '8px' }}
            />
          </div>

          <button className="btn" type="submit" style={{ 
            background: '#000', 
            color: '#fff', 
            width: '100%', 
            padding: '12px', 
            fontWeight: 'bold',
            fontSize: '1rem',
            cursor: 'pointer'
          }}>
            Secure Login
          </button>
        </form>
        
        <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.8rem', color: '#999' }}>
          Internal use only. All login attempts are logged.
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;