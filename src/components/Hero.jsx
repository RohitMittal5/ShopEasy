import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowRight, ShieldCheck, Truck, Star } from 'lucide-react';
import './Hero.css';

function Hero() {
  return (
    <section className="hero-section">
      <div className="container hero-container">
        {/* Left Side Content */}
        <div className="hero-content">
          <div className="hero-badge">
            <Star size={14} className="badge-icon" /> New Season Collection
          </div>
          <h1 className="hero-heading">Find products you love</h1>
          <p className="hero-subtitle">
            Discover our latest products at amazing prices! Shop top-quality items from Electronics, Home, Garden, and Sports.
          </p>

          <div className="hero-buttons">
            <Link to="/products" className="btn btn-blue hero-btn">
              Shop Now <ArrowRight size={18} />
            </Link>
          </div>

          <div className="hero-features">
            <div className="feature-item">
              <Truck size={18} /> <span>Fast Shipping</span>
            </div>
            <div className="feature-item">
              <ShieldCheck size={18} /> <span>100% Quality Guaranteed</span>
            </div>
          </div>
        </div>

        {/* Right Side Illustration / Layered Card Graphic */}
        <div className="hero-graphic">
          <div className="hero-card-stack">
            {/* Main Featured Card */}
            <div className="main-card">
              <div className="main-card-image">
                <img
                  src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80"
                  alt="Modern Watch"
                />
              </div>
              <div className="main-card-details">
                <span className="category-badge">Featured</span>
                <h3>Premium Accessories</h3>
                <p className="price">$29.99 <span className="old-price">$49.99</span></p>
              </div>
            </div>

            {/* Floating Floating Layer 1 */}
            <div className="floating-badge badge-top-right">
              <ShoppingBag size={18} color="#2563eb" />
              <div>
                <strong>Special Offer</strong>
                <small>Up to 50% OFF</small>
              </div>
            </div>

            {/* Floating Layer 2 */}
            <div className="floating-badge badge-bottom-left">
              <Star size={18} fill="#f59e0b" color="#f59e0b" />
              <div>
                <strong>4.9 Stars Rating</strong>
                <small>Over 10k Reviews</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
