import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Mail, Phone, MapPin, Heart } from 'lucide-react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer-section">
      <div className="container footer-container">
        {/* Brand Column */}
        <div className="footer-col brand-col">
          <Link to="/" className="footer-logo">
            <ShoppingBag className="logo-icon" size={24} />
            <span>Shop<strong>Easy</strong></span>
          </Link>
          <p className="footer-desc">
            Your reliable modern e-commerce store offering top-tier Electronics, Home, Garden, and Sports essentials at unmatched prices.
          </p>
          <div className="footer-contact-info">
            <p><MapPin size={16} /> 123 Commerce St, Tech City</p>
            <p><Phone size={16} /> +1 (800) 123-4567</p>
            <p><Mail size={16} /> support@shopeasy.com</p>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/my-home">My Home</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div className="footer-col">
          <h4>Product Categories</h4>
          <ul>
            <li><Link to="/products">Electronics</Link></li>
            <li><Link to="/products">Home</Link></li>
            <li><Link to="/products">Garden</Link></li>
            <li><Link to="/products">Sports</Link></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="footer-col newsletter-col">
          <h4>Stay Connected</h4>
          <p>Subscribe to our newsletter for exclusive discounts and new product updates.</p>
          <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Enter your email" required />
            <button type="submit" className="btn btn-blue">Subscribe</button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container bottom-container">
          <p>&copy; {new Date().getFullYear()} ShopEasy. All rights reserved.</p>
          <p className="footer-credit">Built with <Heart size={14} fill="#ef4444" color="#ef4444" /> using React.js</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
