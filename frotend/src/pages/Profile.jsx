import React, { useContext, useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import '../styles/profile.css';

const formatCurrency = (amount) =>
	`₹${Number(amount || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;

const formatDate = (date) => {
	if (!date) return 'Date unavailable';
	const parsedDate = new Date(date);
	return Number.isNaN(parsedDate.getTime())
		? 'Date unavailable'
		: parsedDate.toLocaleDateString('en-IN', {
				day: 'numeric',
				month: 'short',
				year: 'numeric',
			});
};

const Profile = () => {
	const { user, logout } = useContext(AuthContext);
	const navigate = useNavigate();
	const [orders, setOrders] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState('');
	const [retryCount, setRetryCount] = useState(0);

	useEffect(() => {
		if (!user?.token) {
			setIsLoading(false);
			return undefined;
		}

		const controller = new AbortController();

		const loadOrders = async () => {
			setIsLoading(true);
			setError('');

			try {
				const response = await fetch('https://gadgetgrid-1.onrender.com/api/orders/myorders', {
					headers: { Authorization: `Bearer ${user.token}` },
					signal: controller.signal,
				});
				const data = await response.json().catch(() => []);

				if (!response.ok) {
					throw new Error(data.message || 'Unable to load your orders.');
				}

				setOrders(Array.isArray(data) ? data : []);
			} catch (loadError) {
				if (loadError.name !== 'AbortError') {
					setError(loadError.message || 'Unable to load your orders.');
				}
			} finally {
				if (!controller.signal.aborted) setIsLoading(false);
			}
		};

		loadOrders();
		return () => controller.abort();
	}, [user?.token, retryCount]);

	const initials = useMemo(() => {
		const name = user?.name?.trim();
		return name
			? name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()
			: 'GG';
	}, [user?.name]);

	if (!user) return <Navigate to="/login" replace />;

	const handleLogout = () => {
		logout();
		navigate('/login');
	};

	return (
		<main className="profile-page">
			<header className="profile-heading">
				<div>
					<p className="profile-eyebrow">GadgetGrid account</p>
					<h1>Your profile</h1>
					<p className="profile-subtitle">Manage your account and keep track of your orders.</p>
				</div>
				<Link className="profile-shop-link" to="/">Continue shopping <span aria-hidden="true">→</span></Link>
			</header>

			<section className="profile-summary" aria-label="Account information">
				<div className="profile-avatar" aria-hidden="true">{initials}</div>
				<div className="profile-user-info">
					<p className="profile-eyebrow">Signed in as</p>
					<h2>{user.name || 'GadgetGrid customer'}</h2>
					<p>{user.email || 'Email not available'}</p>
				</div>
				<div className="profile-account-meta">
					<span className="profile-role">{user.role === 'admin' ? 'Administrator' : 'Customer account'}</span>
					<button type="button" className="profile-logout" onClick={handleLogout}>Log out</button>
				</div>
			</section>

			<section className="profile-orders" aria-labelledby="orders-heading">
				<div className="profile-section-heading">
					<div>
						<p className="profile-eyebrow">Your activity</p>
						<h2 id="orders-heading">Order history</h2>
					</div>
					{!isLoading && !error && <span className="profile-order-count">{orders.length} {orders.length === 1 ? 'order' : 'orders'}</span>}
				</div>

				{isLoading ? (
					<div className="profile-message" role="status">Loading your orders…</div>
				) : error ? (
					<div className="profile-message profile-message-error" role="alert">
						<p>{error}</p>
						<button type="button" onClick={() => setRetryCount((count) => count + 1)}>Try again</button>
					</div>
				) : orders.length === 0 ? (
					<div className="profile-empty-state">
						<div className="profile-empty-icon" aria-hidden="true">▤</div>
						<h3>No orders yet</h3>
						<p>Your purchases will appear here once you place an order.</p>
						<Link to="/" className="profile-primary-link">Explore gadgets</Link>
					</div>
				) : (
					<div className="profile-order-list">
						{orders.map((order) => (
							<article className="profile-order-card" key={order._id}>
								<div className="profile-order-topline">
									<div>
										<p className="profile-eyebrow">Order placed {formatDate(order.createdAt)}</p>
										<h3>Order #{String(order._id || '').slice(-8).toUpperCase()}</h3>
									</div>
									<span className={`profile-status profile-status-${String(order.status || 'pending').toLowerCase()}`}>
										{String(order.paymentId || '').startsWith('demo_') ? `Demo payment · ${order.status || 'pending'}` : (order.status || 'pending')}
									</span>
								</div>

								<div className="profile-order-products">
									{(order.products || []).map((item, index) => {
										const product = item.productId || item.product;
										const productName = typeof product === 'object' && product?.name
											? product.name
											: `Gadget ${index + 1}`;
										return (
											<div className="profile-order-product" key={item._id || `${order._id}-${index}`}>
												<span>{productName}</span>
												<span>Qty {item.qty || item.quantity || 1}</span>
												<strong>{formatCurrency(item.price)}</strong>
											</div>
										);
									})}
								</div>

								<div className="profile-order-footer">
									<div className="profile-delivery-address">
										<span>Delivering to</span>
										<strong>{order.address?.fullName || order.address?.name || user.name}</strong>
										<span>{[order.address?.city, order.address?.country].filter(Boolean).join(', ') || 'Address on order'}</span>
									</div>
									<div className="profile-order-total">
										<span>Total</span>
										<strong>{formatCurrency(order.totalamount)}</strong>
									</div>
								</div>
							</article>
						))}
					</div>
				)}
			</section>
		</main>
	);
};

export default Profile;
