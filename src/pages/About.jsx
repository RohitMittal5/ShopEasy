import React from 'react';
import { ShoppingBag, Users, Award, ShieldCheck, Heart } from 'lucide-react';
import './About.css';

function About() {
  return (
    <div className="about-page container">
      {/* Header */}
      <div className="about-header">
        <span className="category-badge">About ShopEasy</span>
        <h1>Your Trusted Shopping Companion</h1>
        <p>Providing high-quality products at accessible prices with an effortless online shopping experience.</p>
      </div>

      {/* Brand Story Section */}
      <div className="about-grid">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1556742049-0a67568a0d70?w=800&auto=format&fit=crop&q=80"
            alt="About ShopEasy"
          />
        </div>
        <div className="about-content">
          <h2>Our Mission</h2>
          <p>
            At <strong>ShopEasy</strong>, we believe shopping should be simple, convenient, and enjoyable. Founded with the mission to connect customers with top-tier products across Electronics, Home decor, Garden essentials, and Sports gear, we carefully curate every item for reliability and value.
          </p>
          <p>
            Whether you're upgrading your workspace or finding the perfect gift, ShopEasy guarantees quality products, fast shipping, and friendly support every step of the way.
          </p>
        </div>
      </div>

      {/* Stats Counter */}
      <div className="stats-grid">
        <div className="stat-card">
          <ShoppingBag size={32} className="stat-icon" />
          <h3>10,000+</h3>
          <p>Products Delivered</p>
        </div>
        <div className="stat-card">
          <Users size={32} className="stat-icon" />
          <h3>5,000+</h3>
          <p>Happy Customers</p>
        </div>
        <div className="stat-card">
          <Award size={32} className="stat-icon" />
          <h3>99.8%</h3>
          <p>Satisfaction Rate</p>
        </div>
        <div className="stat-card">
          <ShieldCheck size={32} className="stat-icon" />
          <h3>100%</h3>
          <p>Secure Checkout</p>
        </div>
      </div>
    </div>
  );
}

export default About;
