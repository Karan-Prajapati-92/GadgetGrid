import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';

const ProductDetail = () => {

    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    const dispatch = useDispatch();

    // Fetch Product Details
    useEffect(() => {

        const fetchProductDetails = async () => {
            try {
                const res = await fetch(`https://gadgetgrid-1.onrender.com/api/products/${id}`);

                if (!res.ok) {
                    throw new Error('Product not found');
                }

                const data = await res.json();
                setProduct(data);

            } catch (error) {
                console.error('Error fetching product details:', error);
                setProduct(null);

            } finally {
                setLoading(false);
            }
        };

        fetchProductDetails();

    }, [id]);


    // Add Product to Cart
    const handleAddToCart = () => {

        if (product) {

            dispatch(addToCart({
                _id: product._id,
                name: product.name,
                price: product.price,
                imageUrl: product.imageUrl || product.image,
                quantity: 1
            }));

            alert('Successfully added to your cart!');
        }

    };


    // Loading State
    if (loading) {
        return (
            <div style={{
                textAlign: 'center',
                margin: '100px',
                color: '#f97316'
            }}>
                Loading Product...
            </div>
        );
    }


    // Product Not Found
    if (!product) {
        return (
            <div style={{
                textAlign: 'center',
                margin: '100px',
                color: '#ef4444'
            }}>
                Product not found
            </div>
        );
    }


    return (

        <div
            className="product-detail-wrapper"
            style={{
                maxWidth: '1200px',
                margin: '0 auto',
                padding: '20px'
            }}
        >

            {/* Breadcrumb Navigation */}
            <div style={{
                color: '#a1a1aa',
                marginBottom: '20px',
                fontSize: '0.95rem'
            }}>

                <Link to="/" style={{ color: '#f97316' }}>
                    Home
                </Link> /

                <Link to="/" style={{ color: '#f97316' }}>
                    Shop
                </Link> /

                {product.category} /

                <span style={{ color: '#fff' }}>
                    {product.name}
                </span>

            </div>


            <div className="product-detail">

                {/* Left Side: Image */}
                <div className="detail-image-container">

                    <img
                        src={product.imageUrl || product.image}
                        alt={product.name}
                        className="detail-image"
                    />

                </div>


                {/* Right Side: Information Block */}
                <div className="detail-info">

                    <h2 style={{
                        fontSize: '2.8rem',
                        marginBottom: '10px'
                    }}>
                        {product.name}
                    </h2>


                    <p
                        className="detail-price"
                        style={{
                            fontSize: '2.5rem',
                            margin: '15px 0'
                        }}
                    >
                        ₹{product.price.toFixed(2)}
                    </p>


                    {/* Description */}
                    <div style={{ marginBottom: '25px' }}>

                        <h4 style={{
                            color: '#fff',
                            marginBottom: '10px'
                        }}>
                            Product Description
                        </h4>

                        <p style={{
                            color: '#a1a1aa',
                            lineHeight: '1.8'
                        }}>
                            {product.description}
                        </p>

                    </div>


                    {/* Cart & Stock Actions */}
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '20px'
                    }}>

                        <button
                            onClick={handleAddToCart}
                            className="btn"
                            style={{
                                flexGrow: '1',
                                padding: '18px',
                                fontSize: '1.2rem'
                            }}
                            disabled={product.stock <= 0}
                        >
                            Add to Shopping Cart
                        </button>

                    </div>


                    {/* Stock Availability */}
                    <p style={{
                        marginTop: '20px',
                        color: product.stock > 0
                            ? '#10b981'
                            : '#ef4444',
                        fontWeight: '600'
                    }}>

                        {product.stock > 0
                            ? `In Stock (${product.stock} units available)`
                            : 'Temporarily Out of Stock'}

                    </p>

                </div>

            </div>

        </div>

    );

};

export default ProductDetail;
