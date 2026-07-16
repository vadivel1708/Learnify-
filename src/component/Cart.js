import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

const Cart = ({ cartItems = [], onRemoveFromCart, onClearCart }) => {
  const navigate = useNavigate();
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [animatingItems, setAnimatingItems] = useState(new Set());

  // Trigger entrance animations
  useEffect(() => {
    setAnimatingItems(new Set(cartItems.map(item => item.id)));
  }, [cartItems]);

  // Add animation when new items are added
  useEffect(() => {
    const newIds = cartItems
      .map(item => item.id)
      .filter(id => !animatingItems.has(id));
    if (newIds.length > 0) {
      setAnimatingItems(prev => new Set([...prev, ...newIds]));
    }
  }, [cartItems, animatingItems]);

  const subtotal = cartItems.reduce((sum, item) => sum + (parseFloat(item.price) || 0), 0);
  const total = Math.max(0, subtotal - discount);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (couponCode.toUpperCase() === 'Learnify50') {
      setDiscount(subtotal * 0.5);
      Swal.fire({
        title: 'Coupon Applied!',
        text: 'You got a 50% discount!',
        icon: 'success',
        timer: 1500,
        showConfirmButton: false,
      });
    } else {
      Swal.fire({
        title: 'Invalid Coupon',
        text: 'Try using coupon code: UDEMY50',
        icon: 'error',
      });
    }
  };

  const handleCheckout = () => {
    Swal.fire({
      title: 'Success!',
      text: 'Thank you for your purchase! Redirecting to home...',
      icon: 'success',
      timer: 2000,
      showConfirmButton: false,
    }).then(() => {
      onClearCart?.();
      navigate('/');
    });
  };

  return (
    <div className="cart-page-container">
      <h1 className="cart-page-title">Shopping Cart</h1>
      <p className="cart-item-count">{cartItems.length} {cartItems.length === 1 ? 'Course' : 'Courses'} in Cart</p>

      {cartItems.length === 0 ? (
        <div className="cart-empty-state cart-empty-animate">
          <div className="cart-empty-icon">🛒</div>
          <h3>Your cart is empty.</h3>
          <p>Explore our courses and start learning today!</p>
          <Link to="/" className="btn-keep-shopping">Keep Shopping</Link>
        </div>
      ) : (
        <div className="cart-content-layout">
          <div className="cart-items-list">
            {cartItems.map((item, index) => (
              <div 
                key={item.id} 
                className={`cart-item-row cart-item-animate ${animatingItems.has(item.id) ? 'visible' : ''}`}
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <div
                  className="cart-item-image"
                  style={{ backgroundImage: `url(${item.image || item.img || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=150'})` }}
                />
                <div className="cart-item-details">
                  <h3 className="cart-item-name">{item.title}</h3>
                  <p className="cart-item-desc">{item.desc || item.course || 'By Professional Instructors'}</p>
                  <div className="cart-item-rating">
                    <span className="rating-num">{item.rating || '4.7'}</span>
                    <span className="stars">★★★★★</span>
                    <span className="reviews">({item.reviews || '2,400'} ratings)</span>
                  </div>
                </div>
                <div className="cart-item-actions-section">
                  <div className="cart-item-price-tag">₹{item.price}</div>
                  <button
                    type="button"
                    className="cart-remove-btn"
                    onClick={() => onRemoveFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary-sidebar cart-summary-animate">
            <div className="summary-card">
              <div className="summary-title">Total:</div>
              <div className="summary-price">₹{total.toFixed(2)}</div>
              {discount > 0 && (
                <div className="summary-discount">
                  <span>Discount (50%):</span>
                  <span>- ₹{discount.toFixed(2)}</span>
                </div>
              )}
              <div className="original-price">
                <span>Original Price:</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>

              <button
                type="button"
                className="btn-checkout"
                onClick={handleCheckout}
              >
                Checkout
              </button>

              <form onSubmit={handleApplyCoupon} className="coupon-form">
                <input
                  type="text"
                  placeholder="Enter Coupon (e.g. LEARNIFY0)"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                />
                <button type="submit">Apply</button>
              </form>
              <small className="coupon-hint">Hint: Use code <strong>LEARNIFY50</strong> for 50% off</small>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
