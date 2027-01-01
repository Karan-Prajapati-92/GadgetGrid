import React, { useState, useContext } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { clearCart } from '../redux/cartSlice';
import '../styles/checkout.css';

const Checkout = () => {
  const { user } = useContext(AuthContext);
  const cartItems = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [address, setAddress] = useState({
    fullName: '', street: '', city: '', postalCode: '', country: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * (item.quantity || 1),
    0
  );

  const placeDemoOrder = async () => {
    setError('');
    setIsSubmitting(true);

    try {
      const saveOrderRes = await fetch('https://gadgetgrid-1.onrender.com/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user?.token || ''}`
        },
        body: JSON.stringify({
          products: cartItems.map((item) => ({
            productId: item._id,
            qty: item.quantity || 1,
            price: item.price
          })),
          totalamount: totalPrice,
          address,
          paymentId: `demo_${Date.now()}`
        })
      });
      const data = await saveOrderRes.json().catch(() => ({}));

      if (!saveOrderRes.ok) {
        throw new Error(data.message || 'Could not save your demo order. Please try again.');
      }

      dispatch(clearCart());
      navigate('/profile');
    } catch (error) {
      setError(error.message || 'Could not connect to the server. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!user) {
      alert("Please login first");
      navigate('/login');
      return;
    }

    if (cartItems.length === 0) {
      alert("Your cart is empty");
      navigate('/cart');
      return;
    }

    placeDemoOrder();
  };

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>
      <div className="checkout-content">
        <form onSubmit={handleSubmit} className="shipping-form">
          <h3>Shipping Address</h3>
          <p className="checkout-demo-note">Demo mode: no real payment will be charged.</p>
          {error && <p className="checkout-error" role="alert">{error}</p>}
          <input type="text" placeholder="Full Name" required value={address.fullName} onChange={(e) => setAddress({...address, fullName: e.target.value})} />
          <input type="text" placeholder="Street" required value={address.street} onChange={(e) => setAddress({...address, street: e.target.value})} />
          <input type="text" placeholder="City" required value={address.city} onChange={(e) => setAddress({...address, city: e.target.value})} />
          <input type="text" placeholder="Postal Code" required value={address.postalCode} onChange={(e) => setAddress({...address, postalCode: e.target.value})} />
          <input type="text" placeholder="Country" required value={address.country} onChange={(e) => setAddress({...address, country: e.target.value})} />
          <div className="checkout-summary">
            <h4>Total to Pay: ₹{totalPrice.toFixed(2)}</h4>
            <button type="submit" className="btn" disabled={isSubmitting}>
              {isSubmitting ? 'Placing demo order…' : 'Place demo order'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;