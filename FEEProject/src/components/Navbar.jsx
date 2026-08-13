import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, ShoppingCart, User, Menu, X } from 'lucide-react';
import './Navbar.css';

function Navbar({ cartCount, onOpenCart }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="navbar-header">
      <div className="container navbar-container">
        {/* Brand Logo */}
        <Link to="/" className="navbar-logo" onClick={closeMobileMenu}>
          <ShoppingBag className="logo-icon" size={28} />
          <span>Shop<strong>Easy</strong></span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className={`navbar-links ${mobileMenuOpen ? 'active' : ''}`}>
          <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')} onClick={closeMobileMenu}>
            Home
          </NavLink>
          <NavLink to="/products" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')} onClick={closeMobileMenu}>
            Products
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')} onClick={closeMobileMenu}>
            About
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')} onClick={closeMobileMenu}>
            Contact
          </NavLink>
          <NavLink to="/my-home" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')} onClick={closeMobileMenu}>
            My Home
          </NavLink>
        </nav>

        {/* Right Actions: Cart & Login */}
        <div className="navbar-actions">
          {/* Cart Icon */}
          <button className="cart-btn" onClick={onOpenCart} title="View Cart">
            <ShoppingCart size={20} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>

          {/* Blue/Purple Login Button */}
          <Link to="/login" className="btn btn-login" onClick={closeMobileMenu}>
            <User size={16} className="login-icon" /> Login
          </Link>

          {/* Mobile Menu Toggle */}
          <button className="mobile-toggle" onClick={toggleMobileMenu} aria-label="Toggle menu">
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
