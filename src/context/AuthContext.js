import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);
  const [registeredUsers, setRegisteredUsers] = useState(() => JSON.parse(localStorage.getItem('registered_users')) || []);
  
 // AuthContext.js ke andar products ki initial list ko PKR ke mutabiq set karein
const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('products');
    if (saved) return JSON.parse(saved);
    return [
      { id: 1, name: 'Zinger Burger', category: 'Burgers', price: 1200, inStock: true, image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?fit=crop&w=800&q=80' },
      { id: 6, name: 'Pepperoni Pizza', category: 'Pizza', price: 2500, inStock: true, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?fit=crop&w=800&q=80' },
      { id: 11, name: 'Coca Cola', category: 'Drinks', price: 150, inStock: true, image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?fit=crop&w=800&q=80' },
      { id: 16, name: 'White Sauce Pasta', category: 'Pasta', price: 1400, inStock: true, image: 'https://images.unsplash.com/photo-1645112481338-3562479f6780?fit=crop&w=800&q=80' },
      { id: 21, name: 'Chocolate Cake', category: 'Desserts', price: 1800, inStock: true, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?fit=crop&w=800&q=80' }
    ];
});

  const [orders, setOrders] = useState(() => JSON.parse(localStorage.getItem('all_orders')) || []);

  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
    localStorage.setItem('registered_users', JSON.stringify(registeredUsers));
    localStorage.setItem('all_orders', JSON.stringify(orders));
  }, [products, registeredUsers, orders]);

  const signup = (newUserData) => {
    if (registeredUsers.find(u => u.email === newUserData.email)) return { success: false, message: "User exists!" };
    setRegisteredUsers([...registeredUsers, newUserData]);
    return { success: true };
  };

  const login = (email, password) => {
    const found = registeredUsers.find(u => u.email === email && u.password === password);
    if (found) {
      setUser(found);
      localStorage.setItem('user', JSON.stringify(found));
      return { success: true, role: found.role };
    }
    return { success: false, message: "Invalid credentials." };
  };

  const logout = () => { setUser(null); localStorage.removeItem('user'); };

  // --- 🔔 FUNCTIONS FOR ADMIN PANEL ---

  const placeOrder = (newOrder) => {
    setOrders(prev => [newOrder, ...prev]);
  };

  // ✅ 1. Status Update Function (Jo missing tha)
  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(prevOrders => 
      prevOrders.map(order => 
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };

  const addProduct = (newProd) => setProducts([...products, { ...newProd, id: Date.now() }]);

  // ✅ 2. Delete Product Function (Jo error de raha tha)
  const deleteProduct = (id) => {
    setProducts(prevProducts => prevProducts.filter(p => p.id !== id));
  };

  const toggleStock = (id) => setProducts(products.map(p => p.id === id ? { ...p, inStock: !p.inStock } : p));

  return (
    <AuthContext.Provider value={{ 
      user, signup, login, logout, 
      products, addProduct, deleteProduct, toggleStock, // Added deleteProduct here
      orders, placeOrder, updateOrderStatus // Added updateOrderStatus here
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);