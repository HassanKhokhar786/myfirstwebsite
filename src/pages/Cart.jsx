import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/formatCurrency';
import CartItem from '../components/CartItem';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  paymentMethod: 'cod'
};

function Cart() {
  const {
    cartItems,
    totalItems,
    subtotal,
    shippingFee,
    tax,
    totalAmount,
    updateQuantity,
    removeFromCart,
    clearCart
  } = useCart();

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [formErrors, setFormErrors] = useState({});
  const [orderConfirmation, setOrderConfirmation] = useState(null);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateCheckoutForm = () => {
    const errors = {};

    if (!formData.fullName.trim()) {
      errors.fullName = 'Full name is required.';
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!formData.phone.trim() || formData.phone.trim().length < 7) {
      errors.phone = 'Please enter a valid phone number.';
    }
    if (!formData.address.trim()) {
      errors.address = 'Delivery address is required.';
    }
    if (!formData.city.trim()) {
      errors.city = 'City is required.';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleCheckoutSubmit = (event) => {
    event.preventDefault();
    if (!validateCheckoutForm()) return;

    const confirmation = {
      orderId: `SE-${Date.now().toString().slice(-6)}`,
      customer: { ...formData },
      items: [...cartItems],
      total: totalAmount,
      placedAt: new Date().toLocaleString()
    };

    setOrderConfirmation(confirmation);
    clearCart(false);
    setFormData(INITIAL_FORM);
    setFormErrors({});
  };

  if (orderConfirmation) {
    return (
      <section className="page-section">
        <div className="container">
          <div className="state-box">
            <div className="state-icon success">✓</div>
            <h2>Order Placed Successfully!</h2>
            <p>
              Thank you, <strong>{orderConfirmation.customer.fullName}</strong>. Your
              order <strong>{orderConfirmation.orderId}</strong> has been confirmed for{' '}
              <strong>{formatCurrency(orderConfirmation.total)}</strong>.
            </p>
            <div
              style={{
                textAlign: 'left',
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: '10px',
                padding: '1rem',
                marginBottom: '1.5rem',
                fontSize: '0.9rem'
              }}
            >
              <p style={{ marginBottom: '0.35rem', color: '#0f172a' }}>
                <strong>Shipping To:</strong> {orderConfirmation.customer.address},{' '}
                {orderConfirmation.customer.city}
              </p>
              <p style={{ marginBottom: '0.35rem', color: '#0f172a' }}>
                <strong>Payment Method:</strong>{' '}
                {orderConfirmation.customer.paymentMethod === 'cod'
                  ? 'Cash on Delivery'
                  : 'Credit / Debit Card (Demo)'}
              </p>
              <p style={{ marginBottom: 0, color: '#475569' }}>
                <strong>Items Ordered:</strong>{' '}
                {orderConfirmation.items.reduce((sum, item) => sum + item.quantity, 0)} ·{' '}
                {orderConfirmation.placedAt}
              </p>
            </div>
            <Link to="/" className="btn btn-primary">
              Continue Shopping
            </Link>
          </div>
        </div>
      </section>
    );
  }

  if (cartItems.length === 0) {
    return (
      <section className="page-section">
        <div className="container">
          <div className="state-box">
            <div className="state-icon info">0</div>
            <h2>Your shopping cart is empty</h2>
            <p>Looks like you have not added any products yet. Explore our live catalog!</p>
            <Link to="/" className="btn btn-primary">
              Start Shopping
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const remainingForFreeShipping = Math.max(0, 100 - subtotal);

  return (
    <section className="page-section">
      <div className="container">
        <div className="page-header">
          <div>
            <h1>Shopping Cart ({totalItems})</h1>
            <p style={{ color: '#64748b', fontSize: '0.95rem' }}>
              Review your items and complete your order below.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.6rem' }}>
            <Link to="/" className="btn btn-secondary btn-sm">
              ← Continue Shopping
            </Link>
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={() => clearCart(true)}
            >
              Clear Cart
            </button>
          </div>
        </div>

        <div className="cart-layout">
          <div className="panel-card">
            <h2>Items in Your Cart</h2>
            <div className="cart-list">
              {cartItems.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onUpdateQuantity={updateQuantity}
                  onRemove={removeFromCart}
                />
              ))}
            </div>
          </div>

          <aside className="panel-card">
            <h2>Order Summary</h2>

            <div className="free-shipping-note">
              {remainingForFreeShipping === 0
                ? 'You unlocked FREE standard shipping!'
                : `Add ${formatCurrency(remainingForFreeShipping)} more for FREE shipping.`}
            </div>

            <div className="summary-rows">
              <div className="summary-row">
                <span>Subtotal ({totalItems} items)</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>{shippingFee === 0 ? 'Free' : formatCurrency(shippingFee)}</span>
              </div>
              <div className="summary-row">
                <span>Estimated Tax (5%)</span>
                <span>{formatCurrency(tax)}</span>
              </div>
              <div className="summary-row total">
                <span>Total</span>
                <span>{formatCurrency(totalAmount)}</span>
              </div>
            </div>

            <form className="checkout-form" onSubmit={handleCheckoutSubmit} noValidate>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Checkout Details</h3>

              <div className="field-group">
                <label htmlFor="fullName" className="field-label">
                  Full Name
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  className="input"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleInputChange}
                />
                {formErrors.fullName && (
                  <span className="form-error">{formErrors.fullName}</span>
                )}
              </div>

              <div className="form-row">
                <div className="field-group">
                  <label htmlFor="email" className="field-label">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="input"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                  {formErrors.email && (
                    <span className="form-error">{formErrors.email}</span>
                  )}
                </div>

                <div className="field-group">
                  <label htmlFor="phone" className="field-label">
                    Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    className="input"
                    placeholder="0300-1234567"
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                  {formErrors.phone && (
                    <span className="form-error">{formErrors.phone}</span>
                  )}
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="address" className="field-label">
                  Street Address
                </label>
                <input
                  id="address"
                  name="address"
                  type="text"
                  className="input"
                  placeholder="House #, Street, Area"
                  value={formData.address}
                  onChange={handleInputChange}
                />
                {formErrors.address && (
                  <span className="form-error">{formErrors.address}</span>
                )}
              </div>

              <div className="form-row">
                <div className="field-group">
                  <label htmlFor="city" className="field-label">
                    City
                  </label>
                  <input
                    id="city"
                    name="city"
                    type="text"
                    className="input"
                    placeholder="City name"
                    value={formData.city}
                    onChange={handleInputChange}
                  />
                  {formErrors.city && (
                    <span className="form-error">{formErrors.city}</span>
                  )}
                </div>

                <div className="field-group">
                  <label htmlFor="paymentMethod" className="field-label">
                    Payment Method
                  </label>
                  <select
                    id="paymentMethod"
                    name="paymentMethod"
                    className="select"
                    value={formData.paymentMethod}
                    onChange={handleInputChange}
                  >
                    <option value="cod">Cash on Delivery</option>
                    <option value="card">Card Payment (Demo)</option>
                  </select>
                </div>
              </div>

              <button type="submit" className="btn btn-primary btn-block">
                Place Order · {formatCurrency(totalAmount)}
              </button>
            </form>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default Cart;
