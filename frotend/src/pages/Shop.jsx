import React, { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'
import '../styles/home.css'
import '../styles/shop.css'

const Shop = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://gadgetgrid-1.onrender.com/api/products')
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        const data = await response.json()
        setProducts(data)
      } catch (err) {
        console.error('Error fetching products:', err)
        setError('Could not load products. Please try again later.')
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  return (
    <main className="shop-page">
      <header className="shop-heading">
        <h1>Shop all gadgets</h1>
        <p>Explore our complete collection of smart gadgets and tech.</p>
      </header>

      {loading ? (
        <p className="shop-message">Loading products...</p>
      ) : error ? (
        <p className="shop-message" role="alert">{error}</p>
      ) : products.length === 0 ? (
        <p className="shop-message">No products are available right now.</p>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </main>
  )
}

export default Shop