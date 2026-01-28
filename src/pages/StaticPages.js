import React from 'react';

// --- ABOUT US PAGE ---
export const About = () => (
  <div className="container">
    {/* Hero Section */}
    <div style={{ marginBottom: '40px', borderRadius: '20px', overflow: 'hidden', boxShadow: 'var(--shadow)' }}>
      <img 
        src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=1200&q=80" 
        alt="Premium Culinary Experience" 
        style={{ width: '100%', height: '400px', objectFit: 'cover' }} 
      />
    </div>

    <h1 style={{ color: 'var(--primary)', fontSize: '2.8rem', marginBottom: '20px' }}>Our Culinary Journey</h1>
    
    <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#444' }}>
      The story of FoodieApp began in early 2024, rooted in the vibrant and diverse culinary heart of Karachi. 
      What started as a visionary concept in a boutique kitchen near **5 Star Food Street** has flourished into 
      the city's premier destination for those who demand excellence on their dinner table. We didn't just want 
      to deliver food; we wanted to deliver a five-star restaurant experience, preserved perfectly from the 
      chef's pan to your doorstep.
    </p>

    <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#444' }}>
      Our inspiration was born out of a simple observation: the local delivery landscape lacked the soul of 
      true hospitality. We saw an opportunity to bridge the gap between world-class culinary expertise and 
      modern convenience. By hand-picking only the most skilled chefs and insisting on artisanal preparation 
      methods, we transformed the perception of "ordered-in" food into a curated dining event.
    </p>

    {/* Signature Dishes Highlights */}
    <h2 style={{ textAlign: 'center', margin: '50px 0 30px', color: 'var(--secondary)' }}>Our Signature Creations</h2>
    <div className="grid" style={{ marginBottom: '50px' }}>
      <div className="food-card">
        <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500" alt="Zinger Burger" />
        <div className="food-card-body">
          <h3>The Iconic Zinger</h3>
          <p>A masterclass in crunch and spice, prepared with our secret 12-spice blend.</p>
        </div>
      </div>
      <div className="food-card">
        <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500" alt="BBQ Pizza" />
        <div className="food-card-body">
          <h3>Artisanal BBQ Pizza</h3>
          <p>Flame-grilled chicken topped with smoked mozzarella and house-made sauce.</p>
        </div>
      </div>
      <div className="food-card">
        <img src="https://images.unsplash.com/photo-1645112481338-3562479f6780?w=500" alt="Alfredo Pasta" />
        <div className="food-card-body">
          <h3>Creamy Alfredo</h3>
          <p>Silky fettuccine tossed in premium parmesan and fresh Highland cream.</p>
        </div>
      </div>
    </div>

    <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#444' }}>
      At FoodieApp, hygiene is not a checkbox; it is our foundation. Our partner kitchens operate under 
      strict 5-star safety protocols, mirroring the standards of international luxury hotels. Each chef 
      is trained in the art of professional hospitality, ensuring that every garnish is placed with intent 
      and every ingredient is sourced from trusted local organic farms and premium importers.
    </p>

    <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#444' }}>
      As we look toward the future, our vision extends beyond the borders of Karachi. We are currently 
      preparing to bring the FoodieApp standard of excellence to major hubs across Pakistan, maintaining 
      our commitment to quality as we scale. We believe that everyone deserves access to a meal that has 
      been prepared with passion, precision, and the highest regard for safety.
    </p>

    <div style={{ marginTop: '40px', textAlign: 'center' }}>
      <img 
        src="https://images.unsplash.com/photo-1550547660-d9450f859349?w=1000&q=80" 
        alt="Chef's Quality" 
        style={{ width: '100%', maxHeight: '300px', objectFit: 'cover', borderRadius: '15px' }} 
      />
    </div>
  </div>
);

// --- CONTACT US PAGE ---
export const Contact = () => (
  <div className="container">
    <h1 style={{ textAlign: 'center', marginBottom: '10px' }}>Guest Relations</h1>
    <p style={{ textAlign: 'center', color: '#666', marginBottom: '40px' }}>We are here to ensure your experience is nothing short of perfect.</p>
    
    <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
      {/* Contact Info Card */}
      <div className="food-card" style={{ padding: '30px' }}>
        <h3 style={{ color: 'var(--primary)', marginBottom: '20px' }}>Our Location</h3>
        <p style={{ fontSize: '1.2rem', fontWeight: 'bold', margin: '10px 0' }}>
          📍 5 Star Food Street, Karachi, Pakistan
        </p>
        <hr style={{ border: '0', borderTop: '1px solid #eee', margin: '20px 0' }} />
        <p><strong>Concierge Hours:</strong><br /> 10:00 AM — 12:00 AM (Mon - Sun)</p>
        <p><strong>Email:</strong> support@foodieapp.com.pk</p>
        <p><strong>Phone:</strong> +92 21 3456 7890</p>
        <div style={{ marginTop: '20px', padding: '15px', background: '#fff5f5', borderRadius: '10px', color: 'var(--red)' }}>
          <strong>Note:</strong> For urgent order inquiries, please use the live chat in your dashboard.
        </div>
      </div>

      {/* Form Card */}
      <div className="food-card" style={{ padding: '30px' }}>
        <form className="form-group">
          <label>Full Name</label>
          <input type="text" className="form-group input" placeholder="How should we address you?" />
          <label>Email Address</label>
          <input type="email" className="form-group input" placeholder="email@domain.com" />
          <label>How can we help?</label>
          <textarea className="form-group input" rows="5" placeholder="Share your feedback or inquiry with our concierge team..."></textarea>
          <button className="btn" type="button" onClick={() => alert('Your message has been received. Our team will contact you shortly.')}>Send Inquiry</button>
        </form>
      </div>
    </div>
  </div>
);

// --- FAQ PAGE ---
export const FAQ = () => (
  <div className="container" style={{ maxWidth: '900px' }}>
    <h1 style={{ textAlign: 'center', marginBottom: '40px' }}>Frequently Asked Questions</h1>
    
    <div className="food-card" style={{ padding: '40px' }}>
      <section style={{ marginBottom: '30px' }}>
        <h2 style={{ color: 'var(--primary)' }}>Ordering & Delivery</h2>
        <hr />
        <h3>✨ How do I place a premium order?</h3>
        <p>Simply select your favorite dishes from our curated menu, add them to your cart, and proceed to our secure checkout.</p>
        
        <h3>🕒 What is the typical delivery timeframe?</h3>
        <p>Our standard delivery window is 35–50 minutes. This ensures your food is prepared fresh and arrives at the perfect temperature.</p>
        
        <h3>🚦 How are peak hour delays handled?</h3>
        <p>During high-demand periods or Karachi rain, we prioritize food integrity over speed. You will be notified of any delays via our live tracking system.</p>
      </section>

      <section style={{ marginBottom: '30px' }}>
        <h2 style={{ color: 'var(--primary)' }}>Quality & Hygiene</h2>
        <hr />
        <h3>🧼 What are your hygiene standards?</h3>
        <p>Our kitchens follow ISO-certified safety protocols. All staff undergo daily health checks and operate in a strictly sanitized environment.</p>
        
        <h3>🌡️ How is my food kept hot?</h3>
        <p>We use military-grade thermal insulated bags that maintain heat for up to 60 minutes during transit.</p>
      </section>

      <section>
        <h2 style={{ color: 'var(--primary)' }}>Payments & Refunds</h2>
        <hr />
        <h3>💳 Which payment methods do you accept?</h3>
        <p>We accept Visa, Mastercard, all major digital wallets, and Cash on Delivery at 5 Star Food Street and surrounding areas.</p>
        
        <h3>🔄 What is your refund policy?</h3>
        <p>If your meal does not meet our 5-star standard, please contact our concierge within 30 minutes of delivery for a full resolution.</p>
        
        <h3>📞 How quickly does support respond?</h3>
        <p>Our live concierge team is available to assist you within 2-5 minutes during standard operating hours.</p>
      </section>
    </div>
  </div>
);

// --- 404 PAGE ---
export const NotFound = () => (
  <div className="container" style={{ textAlign: 'center', padding: '120px 0' }}>
    <h1 style={{ fontSize: '10rem', color: '#eee', margin: '0', fontWeight: '900' }}>404</h1>
    <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>A Momentary Interruption</h2>
    <p style={{ maxWidth: '500px', margin: '0 auto 30px', color: '#666', lineHeight: '1.6' }}>
      It seems the page you are looking for has been moved or is currently being prepared by our chefs. 
      Allow us to guide you back to our main menu for something delicious.
    </p>
    <a href="/" className="btn" style={{ display: 'inline-block', textDecoration: 'none', padding: '15px 40px' }}>Return to Home</a>
  </div>
);