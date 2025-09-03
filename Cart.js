import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Cart = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: 'Classic White T-Shirt',
      price: 899,
      image: '👕',
      quantity: 1,
      size: 'M'
    },
    {
      id: 2,
      name: 'Denim Jeans',
      price: 2499,
      image: '👖',
      quantity: 1,
      size: '32'
    }
  ]);

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      setCartItems(cartItems.filter(item => item.id !== id));
    } else {
      setCartItems(cartItems.map(item => 
        item.id === id ? { ...item, quantity: newQuantity } : item
      ));
    }
  };

  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const gst = total * 0.18; // 18% GST for clothing in India

  const handleCheckout = () => {
    alert('Thank you for your order! Your items will be shipped soon.');
    setCartItems([]);
  };

  return (
    <div className="cart">
      <h1>Shopping Bag</h1>
      
      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h2>Your shopping bag is empty</h2>
          <p>Add some stylish items to get started!</p>
          <Link to="/products" className="cta-button">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="item-image">{item.image}</div>
                <div className="item-details">
                  <h3>{item.name}</h3>
                  <p>Size: {item.size}</p>
                  <p>₹{item.price.toLocaleString('en-IN')}</p>
                </div>
                <div className="quantity-controls">
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="quantity-btn"
                  >
                    -
                  </button>
                  <span className="quantity">{item.quantity}</span>
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="quantity-btn"
                  >
                    +
                  </button>
                </div>
                <div className="item-total">
                  ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                </div>
                <button 
                  onClick={() => removeItem(item.id)}
                  className="remove-btn"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          
          <div className="cart-summary">
            <h2>Order Summary</h2>
            <div className="summary-item">
              <span>Subtotal:</span>
              <span>₹{total.toLocaleString('en-IN')}</span>
            </div>
            <div className="summary-item">
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div className="summary-item">
              <span>GST (18%):</span>
              <span>₹{gst.toLocaleString('en-IN')}</span>
            </div>
            <div className="summary-item total">
              <span>Total:</span>
              <span>₹{(total + gst).toLocaleString('en-IN')}</span>
            </div>
            <button onClick={handleCheckout} className="checkout-btn">
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
