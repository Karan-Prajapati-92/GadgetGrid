import React, { useContext } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Shop from './pages/Shop'
import About from './pages/About'
import Policy from './pages/Policy'
import Disclaimer from './pages/Disclaimer'
import Register from './pages/Register'
import Login from './pages/Login'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Profile from './pages/Profile'
import AddProduct from './admin/AddProduct'
import AdminDashboard from './admin/AdminDashboard'
import AdminOrders from './admin/AdminOrders'
import AdminProduct from './admin/AdminProduct'
import AdminUsers from './admin/AdminUsers'
import EditProduct from './admin/EditProdcut'
import { AuthContext } from './context/AuthContext'

const AdminOnly = ({ children }) => {
  const { user } = useContext(AuthContext)

  if (!user) return <Navigate to="/login" replace />
  if (user.role !== 'admin') return <Navigate to="/" replace />
  return children
}







const App = () => {
  return (
  <Router>
<Navbar />
<Routes>
  <Route path="/" element={<Home />} />
<Route path="/shop" element={<Shop />} />
<Route path="/about" element={<About />} />
<Route path="/return" element={<Policy />} />
<Route path="/disclaimer" element={<Disclaimer />} />
<Route path="/register" element={<Register />} />
<Route path="/login" element={<Login />} />
<Route path="/products/:id" element={<ProductDetail />} />
<Route path="/cart" element={<Cart />} />
<Route path="/checkout" element={<Checkout />} /> 
<Route path="/profile" element={<Profile />} />
<Route path="/admin" element={<AdminOnly><AdminDashboard /></AdminOnly>} />
<Route path="/admin/add-product" element={<AdminOnly><AddProduct /></AdminOnly>} />
<Route path="/admin/products" element={<AdminOnly><AdminProduct /></AdminOnly>} />
<Route path="/admin/orders" element={<AdminOnly><AdminOrders /></AdminOnly>} />
<Route path="/admin/users" element={<AdminOnly><AdminUsers /></AdminOnly>} />
<Route path="/admin/products/:id/edit" element={<AdminOnly><EditProduct /></AdminOnly>} />



</Routes>
<Footer />
  </Router>
  )
}

export default App
