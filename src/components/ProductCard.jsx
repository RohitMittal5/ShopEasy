import React from 'react';
import { Star, ShoppingCart } from 'lucide-react';
import './ProductCard.css';

function ProductCard({ product, onAddToCart }) {
  const { category, name, price, rating, image, description } = product;

  return (
    <div className="product-card">
      {/* Product Image Container */}
      <div className="product-image-wrap">
        <span className="category-badge card-category">{category}</span>
        <img src={image} alt={name} className="product-image" />
      </div>

      {/* Product Content Details */}
      <div className="product-card-body">
        <div className="product-rating">
          <Star size={14} fill="#f59e0b" color="#f59e0b" />
          <span>{rating || 4.5}</span>
        </div>

        <h3 className="product-title">{name}</h3>
        <p className="product-desc">{description || 'Premium quality product available at best price.'}</p>

        <div className="product-card-footer">
          <div className="product-price">${price}</div>
          <button className="btn btn-blue buy-now-btn" onClick={() => onAddToCart(product)}>
            <ShoppingCart size={16} /> Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
