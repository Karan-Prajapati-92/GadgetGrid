import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../styles/adminDashboard.css';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [statsError, setStatsError] = useState('');

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }

    const fetchStats = async () => {
      try {
        const res = await fetch('https://gadgetgrid-1.onrender.com/api/dashboard/summary', {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok) {
          setStats(data);
        } else {
          if (res.status === 401) navigate('/login');
          setStatsError(data.message || 'Could not load dashboard metrics.');
        }
      } catch (error) {
        console.error(error);
        setStatsError('Could not connect to the server to load dashboard metrics.');
      }
    };
    fetchStats();
  }, [user, navigate]);

  return (
    <main className="admin-dashboard">
      <header className="admin-dashboard__header">
        <h1>Admin Dashboard</h1>
        <p>Welcome back, <strong>{user?.name || 'Admin'}</strong></p>
      </header>

      {statsError ? (
        <div role="alert" className="admin-dashboard__error">{statsError}</div>
      ) : stats ? (
        <section className="admin-dashboard__stats" aria-label="Store statistics">
          <article className="admin-stat-card">
            <h2>Total Orders</h2>
            <p>{Number(stats.totalOrders || 0).toLocaleString('en-IN')}</p>
          </article>
          <article className="admin-stat-card">
            <h2>Total Products</h2>
            <p>{Number(stats.totalProducts || 0).toLocaleString('en-IN')}</p>
          </article>
          <article className="admin-stat-card">
            <h2>Total Users</h2>
            <p>{Number(stats.totalUsers || 0).toLocaleString('en-IN')}</p>
          </article>
          <article className="admin-stat-card admin-stat-card--revenue">
            <h2>Total Revenue</h2>
            <p>{Number(stats.totalRevenue || 0).toLocaleString('en-IN', {
              style: 'currency',
              currency: 'INR',
              minimumFractionDigits: 2,
              maximumFractionDigits: 2
            })}</p>
          </article>
        </section>
      ) : (
        <div role="status" className="admin-dashboard__loading">Loading metrics…</div>
      )}

      <section className="admin-dashboard__controls">
        <h2>Administrative Controls</h2>
        <div className="admin-dashboard__actions">
          <button className="btn admin-action admin-action--primary" onClick={() => navigate('/admin/add-product')}>Add Product</button>
          <button className="btn admin-action" onClick={() => navigate('/admin/products')}>Manage Products</button>
          <button className="btn admin-action" onClick={() => navigate('/admin/orders')}>Manage Orders</button>
          <button className="btn admin-action" onClick={() => navigate('/admin/users')}>Users Directory</button>
        </div>
      </section>
    </main>
  );
};

export default AdminDashboard;