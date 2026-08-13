import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import ProductGrid from '../components/ProductGrid';
import { ArrowRight, Sparkles, ShieldCheck, RefreshCw, Headset } from 'lucide-react';
import './Home.css';

function Home({ products, onAddToCart }) {
  // Show initially the 4 required products
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <Hero />

      {/* Benefits / Features Bar */}
      <section className="benefits-section">
        <div className="container benefits-container">
          <div className="benefit-card">
            <ShieldCheck size={28} className="benefit-icon" />
            <div>
              <h4>Quality Guaranteed</h4>
              <p>Verified premium products</p>
            </div>
          </div>
          <div className="benefit-card">
            <RefreshCw size={28} className="benefit-icon" />
            <div>
              <h4>Easy 30-Day Returns</h4>
              <p>Hassle-free return policy</p>
            </div>
          </div>
          <div className="benefit-card">
            <Headset size={28} className="benefit-icon" />
            <div>
              <h4>24/7 Support</h4>
              <p>Dedicated customer service</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="featured-section">
        <div className="container">
          <div className="section-title">
            <div className="featured-pill">
              <Sparkles size={14} /> Featured Collection
            </div>
            <h2>Popular Products</h2>
            <p>Check out our top rated items across Electronics, Home, Garden, and Sports</p>
          </div>

          {/* Render 4 Product Cards via ProductGrid using .map() */}
          <ProductGrid products={featuredProducts} onAddToCart={onAddToCart} />

          <div className="view-more-container">
            <Link to="/products" className="btn btn-outline view-all-btn">
              Explore All Products <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
