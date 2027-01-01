import React, { useCallback, useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const AdminProduct = () => {
  const { user } = useContext(AuthContext);
  const [products, setProducts] = useState([]);
  const [error, setError] = useState('');

  const loadProducts = useCallback(async () => {
    try {
      const response = await fetch('https://gadgetgrid-1.onrender.com/api/products');
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Could not load products.');
      setProducts(Array.isArray(data) ? data : []);
      setError('');
    } catch (loadError) {
      setError(loadError.message || 'Could not load products.');
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const removeProduct = async (productId) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;

    try {
      const response = await fetch(`https://gadgetgrid-1.onrender.com/api/products/${productId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${user?.token || ''}` }
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.message || 'Could not delete product.');
      setProducts((currentProducts) => currentProducts.filter((product) => product._id !== productId));
    } catch (deleteError) {
      setError(deleteError.message || 'Could not delete product.');
    }
  };

  return (
    <main style={containerStyle}>
      <div style={headerStyle}>
        <div>
          <p style={eyebrowStyle}>GadgetGrid administration</p>
          <h1 style={headingStyle}>Manage Products</h1>
        </div>
        <Link to="/admin/add-product" style={addButtonStyle}>+ Add product</Link>
      </div>

      {error && <p role="alert" style={errorStyle}>{error}</p>}

      {products.length === 0 && !error ? (
        <p style={emptyStyle}>No products found.</p>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={cellHeaderStyle}>PRODUCT</th>
                <th style={cellHeaderStyle}>CATEGORY</th>
                <th style={cellHeaderStyle}>PRICE</th>
                <th style={cellHeaderStyle}>STOCK</th>
                <th style={cellHeaderStyle}>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product._id}>
                  <td style={cellStyle}>
                    <div style={productCellStyle}>
                      <img src={product.image} alt="" style={imageStyle} />
                      <span>{product.name}</span>
                    </div>
                  </td>
                  <td style={cellStyle}>{product.category}</td>
                  <td style={cellStyle}>₹{Number(product.price || 0).toFixed(2)}</td>
                  <td style={cellStyle}>{product.stock}</td>
                  <td style={cellStyle}>
                    <div style={actionsStyle}>
                      <Link to={`/admin/products/${product._id}/edit`} style={editButtonStyle}>Edit</Link>
                      <button type="button" onClick={() => removeProduct(product._id)} style={deleteButtonStyle}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
};

const containerStyle = { maxWidth: '1100px', margin: '40px auto', padding: '28px', color: '#1f2937', background: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '12px', boxShadow: '0 8px 24px rgba(31,41,55,0.07)' };
const headerStyle = { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', marginBottom: '24px' };
const eyebrowStyle = { margin: '0 0 6px', color: '#64748b', fontSize: '12px', letterSpacing: '0.1em', textTransform: 'uppercase' };
const headingStyle = { margin: 0, color: '#c2410c', WebkitTextFillColor: '#c2410c' };
const addButtonStyle = { padding: '10px 14px', borderRadius: '7px', color: '#fff', background: '#ea580c', fontWeight: 600, whiteSpace: 'nowrap' };
const errorStyle = { padding: '12px', color: '#fecaca', background: '#450a0a', borderRadius: '7px' };
const emptyStyle = { padding: '36px 12px', color: '#64748b', textAlign: 'center' };
const tableStyle = { width: '100%', borderCollapse: 'collapse', textAlign: 'left' };
const cellHeaderStyle = { padding: '13px 12px', color: '#64748b', borderBottom: '1px solid #e2e8f0', fontSize: '12px' };
const cellStyle = { padding: '13px 12px', color: '#334155', borderBottom: '1px solid #eef2f7', fontSize: '14px' };
const productCellStyle = { display: 'flex', alignItems: 'center', gap: '12px', minWidth: '210px' };
const imageStyle = { width: '44px', height: '44px', objectFit: 'cover', borderRadius: '6px', background: '#f1f5f9' };
const actionsStyle = { display: 'flex', alignItems: 'center', gap: '8px' };
const editButtonStyle = { padding: '7px 10px', border: '1px solid #cbd5e1', borderRadius: '6px', color: '#334155', background: '#f8fafc' };
const deleteButtonStyle = { padding: '7px 10px', border: '1px solid #fecaca', borderRadius: '6px', color: '#b91c1c', background: '#fff7f7', cursor: 'pointer' };

export default AdminProduct;