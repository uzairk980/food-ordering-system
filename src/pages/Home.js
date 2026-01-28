import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const Home = ({ addToCart }) => {
  const { products } = useAuth(); 
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    'All', 'Burgers', 'Pizza', 'Drinks', 'Pasta', 
    'Desserts', 'Chinese', 'Sides', 'BBQ', 'Salads'
  ];

  const filteredProducts = products.filter(item => {
    const matchesCategory = filter === 'All' || item.category === filter;
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="container">
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h1 style={{ color: 'var(--red)', marginBottom: '10px' }}>Hungry? Order Now!</h1>
        <div style={{ maxWidth: '600px', margin: 'auto' }}>
          <input 
            type="text" 
            placeholder="Search for dishes..." 
            className="form-group input"
            style={{ borderRadius: '25px', paddingLeft: '20px', border: '2px solid var(--orange)' }}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div style={{ display: 'flex', gap: '12px', marginBottom: '40px', overflowX: 'auto', paddingBottom: '10px' }}>
        {categories.map(cat => (
          <button 
            key={cat} 
            type="button" // 👈 Added Fix
            className="btn-outline" 
            onClick={(e) => {
              e.preventDefault(); // 👈 Added Fix
              setFilter(cat);
            }}
            style={{
              whiteSpace: 'nowrap',
              background: filter === cat ? 'var(--orange)' : 'transparent',
              color: filter === cat ? 'white' : 'var(--orange)',
              borderRadius: '20px',
              padding: '8px 25px'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid">
          {filteredProducts.map(item => (
            <div key={item.id} className="food-card">
              <img src={item.image} alt={item.name} loading="lazy" />
              <div className="food-card-body">
                <div>
                  <span style={{ fontSize: '0.8rem', color: '#888' }}>{item.category}</span>
                  <h3 style={{ marginTop: '5px' }}>{item.name}</h3>
                </div>
                <div style={{ marginTop: '15px' }}>
                  <p style={{ color: 'var(--red)', fontWeight: 'bold', fontSize: '1.2rem' }}>
                    Rs{item.price}
                  </p>
                  <button 
                    type="button" // 👈 Added Fix
                    className="btn" 
                    onClick={(e) => {
                      e.preventDefault(); // 👈 Added Fix
                      e.stopPropagation();
                      addToCart(item);
                    }} 
                    disabled={!item.inStock}
                  >
                    {item.inStock ? 'Add to Cart' : 'Out of Stock'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '50px' }}>
          <h3>No products found</h3>
        </div>
      )}
    </div>
  );
};

export default Home;