import React, { useState } from 'react';

const Products = () => {
  const [cart, setCart] = useState([]);

  const products = [
    {
      id: 1,
      name: 'Classic White T-Shirt',
      price: 899,
      image: '👕',
      description: 'Premium cotton crew neck t-shirt',
      category: 'Casual',
      sizes: ['S', 'M', 'L', 'XL']
    },
    {
      id: 2,
      name: 'Business Suit',
      price: 8999,
      image: '👔',
      description: 'Professional wool blend suit',
      category: 'Formal',
      sizes: ['S', 'M', 'L', 'XL']
    },
    {
      id: 3,
      name: 'Denim Jeans',
      price: 2499,
      image: '👖',
      description: 'Comfortable stretch denim jeans',
      category: 'Casual',
      sizes: ['30', '32', '34', '36']
    },
    {
      id: 4,
      name: 'Evening Dress',
      price: 5999,
      image: '👗',
      description: 'Elegant cocktail dress',
      category: 'Evening',
      sizes: ['XS', 'S', 'M', 'L']
    },
    {
      id: 5,
      name: 'Casual Blazer',
      price: 4499,
      image: '🧥',
      description: 'Versatile casual blazer',
      category: 'Casual',
      sizes: ['S', 'M', 'L', 'XL']
    },
    {
      id: 6,
      name: 'Summer Dress',
      price: 2699,
      image: '👗',
      description: 'Light and breezy summer dress',
      category: 'Casual',
      sizes: ['XS', 'S', 'M', 'L']
    },
    {
      id: 7,
      name: 'Formal Shirt',
      price: 1799,
      image: '👔',
      description: 'Crisp cotton formal shirt',
      category: 'Formal',
      sizes: ['S', 'M', 'L', 'XL']
    },
    {
      id: 8,
      name: 'Winter Coat',
      price: 7499,
      image: '🧥',
      description: 'Warm and stylish winter coat',
      category: 'Casual',
      sizes: ['S', 'M', 'L', 'XL']
    }
  ];

  const addToCart = (product) => {
    setCart([...cart, product]);
    alert(`${product.name} added to cart!`);
  };

  return (
    <div className="products">
      <h1>Our Collection</h1>
      <p>Discover the latest trends in fashion</p>
      
      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-image">{product.image}</div>
            <div className="product-info">
              <h3>{product.name}</h3>
              <p className="product-category">{product.category}</p>
              <p>{product.description}</p>
              <div className="product-sizes">
                <span>Sizes: {product.sizes.join(', ')}</span>
              </div>
              <div className="product-price">₹{product.price.toLocaleString('en-IN')}</div>
              <button 
                className="add-to-cart-btn"
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="cart-summary">
        <h3>Shopping Bag</h3>
        <p>Items in bag: {cart.length}</p>
        <p>Total: ₹{cart.reduce((sum, item) => sum + item.price, 0).toLocaleString('en-IN')}</p>
      </div>
    </div>
  );
};

export default Products;
