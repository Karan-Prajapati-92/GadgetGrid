import React from 'react'
import { Link } from 'react-router-dom'
import '../styles/home.css'

const Home = () => {
  return (
    <div className="home">
      <section className="home-hero">
        <h1>Welcome to GadgetGrid</h1>
        <p>Welcome to our awesome gadget store!</p>
        <Link to="/shop" className="btn">Start Shopping</Link>
      </section>
    </div>
  )
}

export default Home