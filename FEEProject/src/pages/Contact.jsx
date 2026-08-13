import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // Reset form after 4 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  return (
    <div className="contact-page container">
      {/* Header */}
      <div className="contact-header">
        <h1>Contact Us</h1>
        <p>Have questions or feedback? We'd love to hear from you!</p>
      </div>

      <div className="contact-grid">
        {/* Left Side: Contact Info */}
        <div className="contact-info-card">
          <h2>Get in Touch</h2>
          <p>Fill out the form or reach out directly through our contact details below.</p>

          <div className="contact-method-list">
            <div className="contact-method">
              <div className="method-icon"><MapPin size={20} /></div>
              <div>
                <strong>Location</strong>
                <p>123 Commerce St, Tech City, TC 90210</p>
              </div>
            </div>

            <div className="contact-method">
              <div className="method-icon"><Phone size={20} /></div>
              <div>
                <strong>Phone</strong>
                <p>+1 (800) 123-4567</p>
              </div>
            </div>

            <div className="contact-method">
              <div className="method-icon"><Mail size={20} /></div>
              <div>
                <strong>Email</strong>
                <p>support@shopeasy.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Contact Form */}
        <div className="contact-form-card">
          {submitted ? (
            <div className="success-box">
              <CheckCircle size={48} className="success-icon" />
              <h3>Thank You!</h3>
              <p>Your message has been sent successfully. Our team will get back to you shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <h3>Send Us a Message</h3>

              <div className="form-group">
                <label>Your Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                />
              </div>

              <div className="form-group">
                <label>Your Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                />
              </div>

              <div className="form-group">
                <label>Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Order Inquiry / Feedback"
                  required
                />
              </div>

              <div className="form-group">
                <label>Message</label>
                <textarea
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can we help you?"
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-blue submit-btn">
                Send Message <Send size={16} />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default Contact;
