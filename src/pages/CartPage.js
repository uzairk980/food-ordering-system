import React from 'react';
import { Link } from 'react-router-dom';

const CartPage = ({ cart, setCart }) => {
  const total = cart.reduce((sum, item) => sum + item.price * (item.qty || 1), 0);

  const updateQty = (id, change) => {
    setCart(cart.map(i => i.id === id ? { ...i, qty: Math.max(1, (i.qty || 1) + change) } : i));
  };

  if (cart.length === 0) return <div className="container"><h2>Cart Khali Hai! <Link to="/">Order Karein</Link></h2></div>;

  return (
    <div className="container">
      <h1>Aapka Cart</h1>
      {cart.map(item => (
        <div key={item.id} style={{display:'flex', background:'white', padding:'15px', marginBottom:'10px', borderRadius:'10px', alignItems:'center', justifyContent:'space-between', boxShadow: '0 2px 5px rgba(0,0,0,0.1)'}}>
          <img src={item.image || item.img} width="60" height="60" style={{borderRadius:'5px', objectFit: 'cover'}} />
          <h4 style={{flex: 1, marginLeft: '15px'}}>{item.name}</h4>
          <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
            <button type="button" onClick={(e) => { e.preventDefault(); updateQty(item.id, -1); }} className="btn-outline" style={{padding: '2px 10px'}}>-</button>
            <span style={{fontWeight: 'bold'}}>{item.qty || 1}</span>
            <button type="button" onClick={(e) => { e.preventDefault(); updateQty(item.id, 1); }} className="btn-outline" style={{padding: '2px 10px'}}>+</button>
          </div>
          <p style={{marginLeft: '20px', fontWeight: 'bold'}}>Rs {(item.price * (item.qty || 1)).toFixed(2)}</p>
        </div>
      ))}
      <div style={{textAlign: 'right', marginTop: '20px'}}>
        <h2>Total: Rs{total.toFixed(2)}</h2>
        <Link to="/checkout" className="btn" style={{display: 'inline-block', textDecoration: 'none', width: 'auto', padding: '10px 30px'}}>
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
};

export default CartPage;