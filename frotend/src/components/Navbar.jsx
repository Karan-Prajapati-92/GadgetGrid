
import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

import '../styles/navbar.css';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const cartItems = useSelector((state) => state.cart.cartItems);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="navbar">

      <div className="navbar-brand">
        <Link to="/">
          <img
            src="/logo.png"
            alt="gadgetgrid"
            style={{ height: '60px', width: '250px' }}
          />
        </Link>
      </div>

      <ul className="navbar-links">
        <li><Link to="/shop">Shop</Link></li>

        <li>
          <Link to="/cart">Cart ({cartItems.length})</Link>
        </li>

        {user ? (
          <>
            <li>
              <Link to="/profile">
                Hi, {user.name || 'User'}
              </Link>
            </li>

            {user.role === 'admin' && (
              <li>
                <Link to="/admin">Admin</Link>
              </li>
            )}

            <li>
              <button
                onClick={handleLogout}
                className="btno-logout"
              >
                Logout
              </button>
            </li>
          </>
        ) : (
          <li>
            <Link to="/login">Login</Link>
          </li>
        )}
      </ul>

    </div>
  );
};

export default Navbar;
