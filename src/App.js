import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute'; 
import PrivateRoute from './components/PrivateRoute'; 

// Components
import Navbar from './components/Navbar'; // Aapki alag file wala navbar
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// Pages
import Home from './pages/Home';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import AdminDashboard from './pages/AdminDashboard';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AdminLogin from './pages/AdminLogin';
import { About, Contact, FAQ, NotFound } from './pages/StaticPages';

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const exist = prevCart.find(x => x.id === product.id);
      if (exist) {
        return prevCart.map(x => x.id === product.id ? { ...exist, qty: exist.qty + 1 } : x);
      } else {
        return [...prevCart, { ...product, qty: 1 }];
      }
    });
  };

  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <div className="app-container">
          {/* Sahi Navbar yahan call ho raha hai */}
          <Navbar cartCount={cart.length} />
          
          <main className="main-content" style={{ minHeight: '80vh' }}>
            <Routes>
              <Route path="/" element={<Home addToCart={addToCart} />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/cart" element={<CartPage cart={cart} setCart={setCart} />} />

              <Route path="/checkout" element={
                <PrivateRoute>
                  <CheckoutPage cart={cart} setCart={setCart} />
                </PrivateRoute>
              } />
              
              <Route path="/admin" element={
                <ProtectedRoute roleRequired="admin">
                  <AdminDashboard />
                </ProtectedRoute>
              } />
              
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;