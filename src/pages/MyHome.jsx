import React from 'react';
import { Link } from 'react-router-dom';
import { User, Package, Heart, CreditCard, Settings, ShoppingBag, ArrowRight } from 'lucide-react';
import './MyHome.css';

function MyHome({ userName = 'Guest User', cartCount = 0 }) {
  // Sample order history data for demo
  const recentOrders = [
    { id: 'ORD-9082', date: '2026-08-10', items: 2, total: 30.00, status: 'Delivered' },
    { id: 'ORD-8811', date: '2026-08-02', items: 1, total: 20.00, status: 'In Transit' }
  ];

  return (
    <div className="myhome-page container">
      {/* Welcome Banner */}
      <div className="welcome-banner">
        <div className="welcome-avatar">
          <User size={36} />
        </div>
        <div className="welcome-text">
          <h1>Welcome back, {userName}!</h1>
          <p>Manage your orders, active cart items, saved favorites, and account preferences.</p>
        </div>
      </div>

      {/* Quick Dashboard Cards */}
      <div className="dashboard-grid">
        <div className="dash-card">
          <div className="dash-card-icon blue"><Package size={24} /></div>
          <div>
            <h3>2 Orders</h3>
            <p>Recent purchases</p>
          </div>
        </div>

        <div className="dash-card">
          <div className="dash-card-icon purple"><ShoppingBag size={24} /></div>
          <div>
            <h3>{cartCount} Items</h3>
            <p>Currently in cart</p>
          </div>
        </div>

        <div className="dash-card">
          <div className="dash-card-icon green"><Heart size={24} /></div>
          <div>
            <h3>4 Items</h3>
            <p>Saved to Wishlist</p>
          </div>
        </div>

        <div className="dash-card">
          <div className="dash-card-icon orange"><CreditCard size={24} /></div>
          <div>
            <h3>ShopEasy Points</h3>
            <p>150 rewards earned</p>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="myhome-layout">
        {/* Recent Orders Section */}
        <div className="myhome-section">
          <div className="section-header">
            <h2>Recent Orders</h2>
            <Link to="/products" className="see-all-link">Browse Products</Link>
          </div>

          <div className="orders-list">
            {recentOrders.map((order) => (
              <div key={order.id} className="order-row">
                <div className="order-main">
                  <Package size={20} className="order-icon" />
                  <div>
                    <strong>{order.id}</strong>
                    <small>Placed on {order.date} • {order.items} items</small>
                  </div>
                </div>
                <div className="order-status-group">
                  <span className={`status-pill ${order.status === 'Delivered' ? 'delivered' : 'transit'}`}>
                    {order.status}
                  </span>
                  <span className="order-total">${order.total.toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Action Sidebar */}
        <div className="myhome-sidebar">
          <h3>Quick Actions</h3>
          <div className="action-links">
            <Link to="/products" className="action-link">
              <ShoppingBag size={18} /> Continue Shopping <ArrowRight size={16} className="arrow" />
            </Link>
            <Link to="/contact" className="action-link">
              <Settings size={18} /> Customer Support <ArrowRight size={16} className="arrow" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MyHome;
