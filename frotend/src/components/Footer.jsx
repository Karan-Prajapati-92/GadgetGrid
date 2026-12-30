import React from 'react'
import { Link } from 'react-router-dom'
import '../styles/footer.css'

const Footer = () => {
  return (
    <div className="footer">
      <div className="footer-content">
        <ul className="footer-links">
          <li><Link to="/about">About us</Link></li>
          <li><Link to="/return">Return Policy</Link></li>
          <li><Link to="/disclaimer">Disclaimer</Link></li>
        </ul>
      </div>

      <div className="footer-bottom">
        &copy; {new Date().getFullYear()} GadgetGrid. All rights reserved.
      </div>
    </div>
  )
}

export default Footer