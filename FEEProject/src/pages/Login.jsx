import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Lock, Mail, ShoppingBag, ArrowRight } from 'lucide-react';
import './Login.css';

function Login({ onLoginSuccess }) {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isRegister) {
      setMessage(`Account created successfully for ${name || 'User'}! Redirecting...`);
    } else {
      setMessage(`Welcome back! Logged in as ${email}. Redirecting...`);
    }

    if (onLoginSuccess) {
      onLoginSuccess(name || email.split('@')[0] || 'User');
    }

    setTimeout(() => {
      navigate('/my-home');
    }, 1500);
  };

  return (
    <div className="login-page">
      <div className="login-card">
        {/* Brand Header */}
        <div className="login-header">
          <div className="login-logo">
            <ShoppingBag size={28} className="logo-icon" />
            <span>Shop<strong>Easy</strong></span>
          </div>
          <h2>{isRegister ? 'Create an Account' : 'Welcome Back'}</h2>
          <p>{isRegister ? 'Sign up to start shopping easily' : 'Please enter your details to sign in'}</p>
        </div>

        {/* Tab Switcher */}
        <div className="login-tabs">
          <button
            className={`tab-btn ${!isRegister ? 'active' : ''}`}
            onClick={() => { setIsRegister(false); setMessage(''); }}
          >
            Login
          </button>
          <button
            className={`tab-btn ${isRegister ? 'active' : ''}`}
            onClick={() => { setIsRegister(true); setMessage(''); }}
          >
            Register
          </button>
        </div>

        {message && <div className="alert-message">{message}</div>}

        {/* Form */}
        <form onSubmit={handleSubmit} className="login-form">
          {isRegister && (
            <div className="form-group">
              <label>Full Name</label>
              <div className="input-icon-wrap">
                <User size={18} className="input-icon" />
                <input
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </div>
          )}

          <div className="form-group">
            <label>Email Address</label>
            <div className="input-icon-wrap">
              <Mail size={18} className="input-icon" />
              <input
                type="email"
                placeholder="user@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Password</label>
            <div className="input-icon-wrap">
              <Lock size={18} className="input-icon" />
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          {!isRegister && (
            <div className="form-options">
              <label className="remember-me">
                <input type="checkbox" defaultChecked /> Remember me
              </label>
              <a href="#forgot" onClick={(e) => e.preventDefault()} className="forgot-link">
                Forgot password?
              </a>
            </div>
          )}

          <button type="submit" className="btn btn-login submit-login-btn">
            {isRegister ? 'Sign Up' : 'Sign In'} <ArrowRight size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
