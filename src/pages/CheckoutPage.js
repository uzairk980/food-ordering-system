import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const CheckoutPage = ({ cart, setCart }) => {
  const { user, placeOrder } = useAuth();
  const navigate = useNavigate();

  // Initialize customer state with logged-in user's name
  const [customer, setCustomer] = useState({ 
    name: user?.name || '', 
    address: '', 
    phone: '' 
  });

  // Safe Total Calculation (handling potential string prices)
  const total = cart.reduce((sum, item) => {
    const price = Number(item.price) || 0;
    return sum + (price * item.qty);
  }, 0);

  // Redirect if cart is empty
  useEffect(() => {
    if (cart.length === 0) {
      alert("Your cart is empty! Add some food first.");
      navigate('/');
    }
  }, [cart, navigate]);

  const handleOrder = (e) => {
    e.preventDefault();

    // Final security check
    if (!user) {
      alert("Please login to place an order.");
      navigate('/login');
      return;
    }

    const newOrder = {
      id: `ORD-${Date.now()}`,
      customer: {
        ...customer,
        email: user.email // Linking order to user email
      },
      items: cart,
      total: total, // Keeping as Number for Admin Dashboard math
      date: new Date().toLocaleString(),
      status: 'Pending'
    };
    
    placeOrder(newOrder); 
    setCart([]); 
    alert("Shukriya! Aapka order mil gaya hai.");
    navigate('/'); 
  };

  const styles = {
    container: { padding: '40px 20px', maxWidth: '800px', margin: '0 auto' },
    wrapper: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', alignItems: 'start' },
    summary: { background: '#f9f9f9', padding: '20px', borderRadius: '10px' },
    itemRow: { display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '0.9rem' }
  };

  return (
    <div style={styles.container}>
      <h2 style={{ marginBottom: '30px' }}>Finalize Your Order</h2>
      
      <div style={styles.wrapper}>
        {/* Left Side: Form */}
        <form onSubmit={handleOrder} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }} className="food-card">
          <h4>Delivery Details</h4>
          <input 
            type="text" 
            placeholder="Full Name" 
            required 
            value={customer.name}
            onChange={e => setCustomer({...customer, name: e.target.value})} 
            className="input" 
          />
          <input 
            type="text" 
            placeholder="Complete Delivery Address" 
            required 
            onChange={e => setCustomer({...customer, address: e.target.value})} 
            className="input" 
          />
          <input 
            type="tel" 
            placeholder="Mobile Number (e.g. 03001234567)" 
            required 
            onChange={e => setCustomer({...customer, phone: e.target.value})} 
            className="input" 
          />
          <button className="btn" type="submit" style={{ width: '100%', marginTop: '10px' }}>
            Confirm & Place Order
          </button>
        </form>

        {/* Right Side: Summary */}
        <div style={styles.summary}>
          <h4>Order Summary</h4>
          <div style={{ margin: '20px 0' }}>
            {cart.map(item => (
              <div key={item.id} style={styles.itemRow}>
                <span>{item.name} x {item.qty}</span>
                <span>${(Number(item.price) * item.qty).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div style={{ borderTop: '2px solid #ddd', paddingTop: '15px', display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontWeight: 'bold' }}>Total Payable:</span>
            <span style={{ fontWeight: 'bold', color: '#ff4757', fontSize: '1.2rem' }}>
              ${total.toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;