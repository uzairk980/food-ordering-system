import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const AdminDashboard = () => {
  const { products, addProduct, deleteProduct, toggleStock, orders, updateOrderStatus } = useAuth();
  const [newItem, setNewItem] = useState({ name: '', price: '', category: 'Burgers', description: '', image: '' });
  const [preview, setPreview] = useState(null);
  const [activeTab, setActiveTab] = useState('orders');

  const statusFlow = ['Pending', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered'];

  const getNextStatus = (currentStatus) => {
    const currentIndex = statusFlow.indexOf(currentStatus);
    if (currentIndex !== -1 && currentIndex < statusFlow.length - 1) {
      return statusFlow[currentIndex + 1];
    }
    return null;
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewItem({ ...newItem, image: reader.result });
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Ensure price is stored as a number
    const productData = { 
      ...newItem, 
      id: Date.now(), 
      price: Number(newItem.price), 
      inStock: true 
    };
    addProduct(productData);
    setNewItem({ name: '', price: '', category: 'Burgers', description: '', image: '' });
    setPreview(null);
    alert("Product Added Successfully!");
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      deleteProduct(id);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return { bg: '#fff3cd', text: '#856404' };
      case 'Confirmed': return { bg: '#d1ecf1', text: '#0c5460' };
      case 'Preparing': return { bg: '#d4edda', text: '#155724' };
      case 'Out for Delivery': return { bg: '#cce5ff', text: '#004085' };
      case 'Delivered': return { bg: '#e2e3e5', text: '#383d41' };
      default: return { bg: '#f8f9fa', text: '#333' };
    }
  };

  const styles = {
    container: { padding: '30px 5%', fontFamily: "'Inter', sans-serif" },
    tabBar: { display: 'flex', gap: '10px', marginBottom: '30px' },
    card: { background: '#fff', borderRadius: '15px', padding: '25px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', marginBottom: '30px' },
    table: { width: '100%', borderCollapse: 'collapse' },
    th: { textAlign: 'left', padding: '15px', borderBottom: '2px solid #eee', color: '#666' },
    td: { padding: '15px', borderBottom: '1px solid #f1f1f1' },
    badge: (status) => ({
      background: getStatusColor(status).bg,
      color: getStatusColor(status).text,
      padding: '5px 12px',
      borderRadius: '20px',
      fontSize: '0.75rem',
      fontWeight: 'bold'
    })
  };

  return (
    <div style={styles.container}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h2 style={{ margin: 0 }}>Admin Panel</h2>
        <div style={styles.tabBar}>
          <button onClick={() => setActiveTab('orders')} className={activeTab === 'orders' ? 'btn' : 'btn-outline'} style={{ width: 'auto' }}>Orders</button>
          <button onClick={() => setActiveTab('inventory')} className={activeTab === 'inventory' ? 'btn' : 'btn-outline'} style={{ width: 'auto' }}>Inventory</button>
        </div>
      </header>

      {activeTab === 'orders' ? (
        <div style={styles.card}>
          <h3>Active Orders</h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>ID</th>
                  <th style={styles.th}>Customer</th>
                  <th style={styles.th}>Items</th>
                  <th style={styles.th}>Total</th>
                  <th style={styles.th}>Status</th>
                  <th style={styles.th}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders && orders.length > 0 ? orders.map(order => (
                  <tr key={order.id}>
                    <td style={styles.td}>#{order.id?.toString().slice(-5) || '0000'}</td>
                    <td style={styles.td}>
                      <strong>{order.customer?.name || 'Guest'}</strong><br/>
                      <small>{order.customer?.phone || 'No Phone'}</small>
                    </td>
                    <td style={styles.td}>
                      {order.items?.map((i, index) => <div key={index} style={{fontSize: '0.85rem'}}>{i.name} x{i.qty}</div>)}
                    </td>
                    <td style={styles.td}>
                      {/* SAFE FIX: Convert to Number and check for NaN before toFixed */}
                      <strong>pkr{order.total && !isNaN(order.total) ? Number(order.total).toFixed(2) : '0.00'}</strong>
                    </td>
                    <td style={styles.td}><span style={styles.badge(order.status)}>{order.status || 'Pending'}</span></td>
                    <td style={styles.td}>
                      {getNextStatus(order.status) ? (
                        <button 
                          onClick={() => updateOrderStatus(order.id, getNextStatus(order.status))}
                          className="btn" style={{ width: 'auto', fontSize: '0.7rem', padding: '8px 12px' }}
                        >
                          Mark as {getNextStatus(order.status)}
                        </button>
                      ) : <span style={{color: 'green', fontWeight: 'bold'}}>✓ Delivered</span>}
                    </td>
                  </tr>
                )) : <tr><td colSpan="6" style={{textAlign: 'center', padding: '20px'}}>No orders found.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <>
          <div style={styles.card}>
            <h3>Add New Item</h3>
            <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
              <input type="text" placeholder="Item Name" value={newItem.name} onChange={e => setNewItem({...newItem, name: e.target.value})} className="input" required />
              <input type="number" placeholder="Price" value={newItem.price} onChange={e => setNewItem({...newItem, price: e.target.value})} className="input" required />
              <select className="input" value={newItem.category} onChange={e => setNewItem({...newItem, category: e.target.value})}>
                <option>Burgers</option><option>Pizza</option><option>Drinks</option><option>Pasta</option>
              </select>
              <input type="file" onChange={handleImageChange} required style={{fontSize: '0.8rem'}} />
              {preview && <img src={preview} alt="prev" style={{width: '40px', borderRadius: '5px'}}/>}
              <button type="submit" className="btn" style={{ width: 'auto' }}>Upload Product</button>
            </form>
          </div>

          <div style={styles.card}>
            <h3>Menu Inventory</h3>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Item</th>
                  <th style={styles.th}>Category</th>
                  <th style={styles.th}>Price</th>
                  <th style={styles.th}>Stock</th>
                  <th style={styles.th}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map(item => (
                  <tr key={item.id}>
                    <td style={styles.td}>
                      <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                        <img src={item.image} width="40" height="40" style={{ borderRadius: '5px', objectFit: 'cover' }} alt=""/>
                        {item.name}
                      </div>
                    </td>
                    <td style={styles.td}>{item.category}</td>
                    <td style={styles.td}>Rs{Number(item.price).toFixed(2)}</td>
                    <td style={styles.td}>
                      <button 
                        className={item.inStock ? "btn" : "btn-outline"} 
                        onClick={() => toggleStock(item.id)}
                        style={{ fontSize: '0.7rem', width: '110px', padding: '5px' }}
                      >
                        {item.inStock ? 'In Stock' : 'Out of Stock'}
                      </button>
                    </td>
                    <td style={styles.td}>
                      <button onClick={() => handleDelete(item.id)} style={{ background: 'none', border: 'none', color: '#ff4757', cursor: 'pointer', fontWeight: 'bold' }}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};

export default AdminDashboard;