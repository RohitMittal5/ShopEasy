import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartModal from './components/CartModal';
import Home from './pages/Home';
import Products from './pages/Products';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import MyHome from './pages/MyHome';
import { productsData } from './data/products';
import { CheckCircle } from 'lucide-react';
import './index.css';

function App() {
  // Products dataset
  const [products] = useState(productsData);

  // Cart state
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // User state
  const [userName, setUserName] = useState('Guest User');

  // Toast notification state
  const [toastMessage, setToastMessage] = useState('');

  // Show temporary toast message
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 3000);
  };

  // Add product to cart handler (Buy Now interaction)
  const handleAddToCart = (product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });

    showToast(`Added "${product.name}" to cart!`);
    setIsCartOpen(true);
  };

  // Update item quantity in cart
  const handleUpdateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveItem(id);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item))
    );
  };

  // Remove item from cart
  const handleRemoveItem = (id) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  // Simulate Checkout
  const handleCheckout = () => {
    alert('Thank you for your order! Your purchase was successful.');
    setCartItems([]);
    setIsCartOpen(false);
  };

  // Total count of items in cart
  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Router>
      <div className="app-container">
        {/* Top Navbar */}
        <Navbar
          cartCount={totalCartCount}
          onOpenCart={() => setIsCartOpen(true)}
        />

        {/* Route Definitions */}
        <main className="main-content">
          <Routes>
            <Route
              path="/"
              element={<Home products={products} onAddToCart={handleAddToCart} />}
            />
            <Route
              path="/products"
              element={<Products products={products} onAddToCart={handleAddToCart} />}
            />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route
              path="/login"
              element={<Login onLoginSuccess={(name) => setUserName(name)} />}
            />
            <Route
              path="/my-home"
              element={<MyHome userName={userName} cartCount={totalCartCount} />}
            />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer />

        {/* Shopping Cart Drawer Modal */}
        <CartModal
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cartItems={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onCheckout={handleCheckout}
        />

        {/* Toast Alert Notification */}
        {toastMessage && (
          <div className="toast-notification">
            <CheckCircle size={18} color="#60a5fa" />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>
    </Router>
  );
}

export default App;
