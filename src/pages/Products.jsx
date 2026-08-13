import React, { useState } from 'react';
import ProductGrid from '../components/ProductGrid';
import { Search, Filter, RotateCcw } from 'lucide-react';
import './Products.css';

function Products({ products, onAddToCart }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Electronics', 'Home', 'Garden', 'Sports'];

  // Filter products based on search term & selected category
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          product.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
  };

  return (
    <div className="products-page container">
      {/* Header */}
      <div className="products-header">
        <h1>Explore Products</h1>
        <p>Find the best deals across Electronics, Home, Garden, and Sports</p>
      </div>

      {/* Search & Filter Bar */}
      <div className="filter-bar">
        {/* Search Bar */}
        <div className="search-input-wrap">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search products by name or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          {searchTerm && (
            <button className="clear-search-btn" onClick={() => setSearchTerm('')}>
              &times;
            </button>
          )}
        </div>

        {/* Category Buttons */}
        <div className="category-buttons">
          <span className="filter-label"><Filter size={16} /> Category:</span>
          {categories.map((category) => (
            <button
              key={category}
              className={`cat-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}

          {(selectedCategory !== 'All' || searchTerm) && (
            <button className="reset-btn" onClick={resetFilters} title="Reset Filters">
              <RotateCcw size={14} /> Reset
            </button>
          )}
        </div>
      </div>

      {/* Results summary */}
      <div className="results-count">
        Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
      </div>

      {/* Product Cards Grid */}
      <ProductGrid products={filteredProducts} onAddToCart={onAddToCart} />
    </div>
  );
}

export default Products;
