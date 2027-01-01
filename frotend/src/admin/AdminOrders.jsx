import React, { useCallback, useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const AdminOrders = () => {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('https://gadgetgrid-1.onrender.com/api/orders', {
        headers: { Authorization: `Bearer ${user?.token || ''}` }
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || 'Could not load orders.');
      setOrders(Array.isArray(data) ? data : []);
    } catch (fetchError) {
      setError(fetchError.message || 'Could not load orders.');
    } finally {
      setLoading(false);
    }
  }, [user?.token]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const updateStatus = async (id, status) => {
    const res = await fetch(`https://gadgetgrid-1.onrender.com/api/orders/${id}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${user.token}` },
      body: JSON.stringify({ status })
    });
    if (res.ok) setOrders((currentOrders) => currentOrders.map(order => order._id === id ? { ...order, status } : order));
    else setError('Could not update this order status.');
  };

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <div>
          <p style={eyebrowStyle}>GadgetGrid administration</p>
          <h2 style={{ color: '#c2410c', WebkitTextFillColor: '#c2410c', margin: 0 }}>Manage Orders</h2>
        </div>
        <button type="button" onClick={fetchOrders} disabled={loading} style={refreshButtonStyle}>
          {loading ? 'Loading…' : 'Refresh orders'}
        </button>
      </div>
      {error && <p role="alert" style={errorStyle}>{error}</p>}
      {loading ? <p style={messageStyle}>Loading orders…</p> : orders.length === 0 ? (
        <p style={messageStyle}>No orders have been placed yet.</p>
      ) : (
      <div style={{ overflowX: 'auto' }}>
        <table style={tableStyle}>
          <thead>
            <tr style={rowStyle}>
              <th style={thStyle}>ORDER ID</th>
              <th style={thStyle}>CUSTOMER</th>
              <th style={thStyle}>ITEMS</th>
              <th style={thStyle}>TOTAL</th>
              <th style={thStyle}>DATE</th>
              <th style={thStyle}>STATUS</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order._id} style={rowStyle}>
                <td style={tdStyle}>{order._id.substring(0, 8)}...</td>
                <td style={tdStyle}>
                  <div style={customerStyle}>
                    <span style={avatarStyle}>{(order.user?.name || order.address?.fullName || 'U').trim().charAt(0).toUpperCase()}</span>
                    <span><strong>{order.user?.name || order.address?.fullName || 'Guest customer'}</strong><br />{order.user?.email || ''}</span>
                  </div>
                </td>
                <td style={tdStyle}>
                  <div style={itemsStyle}>
                    {(order.products || []).map((item, index) => {
                      const product = item.productId;
                      return (
                        <div key={item._id || `${order._id}-${index}`} style={itemStyle}>
                          {product?.image ? <img src={product.image} alt="" style={productImageStyle} /> : <span style={imagePlaceholderStyle}>No image</span>}
                          <span>{product?.name || 'Product unavailable'} × {item.qty || 1}</span>
                        </div>
                      );
                    })}
                  </div>
                </td>
                <td style={tdStyle}>₹{Number(order.totalamount || 0).toFixed(2)}</td>
                <td style={tdStyle}>{new Date(order.createdAt).toLocaleDateString()}</td>
                <td style={tdStyle}>
                  <select 
                    value={order.status} 
                    onChange={(e) => updateStatus(order._id, e.target.value)}
                    style={{ background: '#ffffff', color: '#1f2937', padding: '6px', border: '1px solid #cbd5e1', borderRadius: '4px', outline: 'none' }}
                  >
                    <option value="pending">Pending</option>
                    <option value="paid">Paid</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      )}
    </div>
  );
};

const containerStyle = { maxWidth: '1200px', margin: '40px auto', padding: '30px', background: '#ffffff', borderRadius: '12px', border: '1px solid #e5e7eb', color: '#1f2937', boxShadow: '0 8px 24px rgba(31,41,55,0.07)' };
const headerStyle = { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', marginBottom: '20px' };
const eyebrowStyle = { margin: '0 0 6px', color: '#64748b', fontSize: '12px', letterSpacing: '0.1em', textTransform: 'uppercase' };
const refreshButtonStyle = { padding: '9px 13px', border: '1px solid #cbd5e1', borderRadius: '7px', color: '#334155', background: '#f8fafc', cursor: 'pointer' };
const errorStyle = { padding: '12px', color: '#991b1b', background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '7px' };
const messageStyle = { padding: '32px 12px', color: '#64748b', textAlign: 'center' };
const tableStyle = { width: '100%', borderCollapse: 'collapse' };
const rowStyle = { borderBottom: '1px solid #eef2f7' };
const thStyle = { padding: '15px', textAlign: 'left', color: '#64748b', fontSize: '0.9rem' };
const tdStyle = { padding: '15px', textAlign: 'left', color: '#334155' };
const customerStyle = { display: 'flex', alignItems: 'center', gap: '10px', minWidth: '180px', fontSize: '13px' };
const avatarStyle = { display: 'grid', width: '36px', height: '36px', flex: '0 0 36px', placeItems: 'center', borderRadius: '50%', color: '#9a3412', background: '#ffedd5', fontWeight: 700 };
const itemsStyle = { display: 'grid', gap: '7px', minWidth: '210px' };
const itemStyle = { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' };
const productImageStyle = { width: '34px', height: '34px', objectFit: 'cover', borderRadius: '5px', background: '#f1f5f9' };
const imagePlaceholderStyle = { display: 'grid', width: '34px', height: '34px', placeItems: 'center', borderRadius: '5px', color: '#64748b', background: '#f1f5f9', fontSize: '8px', textAlign: 'center' };

export default AdminOrders;