import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home">
      <div className="hero-section">
        <h1>Welcome to StyleHub</h1>
        <p>Discover the latest trends in fashion and style</p>
        <Link to="/products" className="cta-button">
          Shop Collection
        </Link>
      </div>
      
      <div className="featured-section">
        <h2>Featured Collections</h2>
        <div className="featured-grid">
          <div className="featured-item">
            <div className="product-image">👕</div>
            <h3>Casual Wear</h3>
            <p>Comfortable and stylish everyday clothing</p>
            <Link to="/products" className="view-more">View Collection</Link>
          </div>
          <div className="featured-item">
            <div className="product-image">👔</div>
            <h3>Formal Attire</h3>
            <p>Professional and elegant business wear</p>
            <Link to="/products" className="view-more">View Collection</Link>
          </div>
          <div className="featured-item">
            <div className="product-image">👗</div>
            <h3>Evening Wear</h3>
            <p>Sophisticated dresses for special occasions</p>
            <Link to="/products" className="view-more">View Collection</Link>
          </div>
        </div>
      </div>
      
      <div className="about-section">
        <h2>Why Choose StyleHub?</h2>
        <div className="features-grid">
          <div className="feature">
            <h3>🎨 Premium Quality</h3>
            <p>Handpicked fabrics and expert craftsmanship</p>
          </div>
          <div className="feature">
            <h3>📏 Perfect Fit</h3>
            <p>Detailed sizing guides and fit guarantees</p>
          </div>
          <div className="feature">
            <h3>🚚 Express Delivery</h3>
            <p>Fast shipping with free returns</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
