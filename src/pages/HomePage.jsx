// src/components/HomePage.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import "bootstrap/dist/css/bootstrap.min.css";
import { FaArrowRight, FaSpinner, FaChevronDown } from 'react-icons/fa';
import productService from '../services/productService';
import '../styles/HomePage.css';

const HomePage = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                const fetchedProducts = await productService.getAllProducts();
                setProducts(fetchedProducts);
            } catch (err) {
                console.error("Failed to fetch products:", err);
                setError("Failed to load products. Please try again later.");
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    if (loading) {
        return (
            <div className="d-flex flex-column align-items-center justify-content-center vh-100 bg-light text-primary">
                <FaSpinner className="spinner-border mb-3" size={60} role="status" style={{ animation: 'spin 1s linear infinite' }} />
                <p className="lead text-muted">Loading your new shopping experience...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="alert alert-danger text-center my-5 shadow-sm" role="alert">
                <h4 className="alert-heading">Uh-oh!</h4>
                <p>{error}</p>
            </div>
        );
    }

    return (
        <div>
            {/* Hero Section */}
            <header className="hero-section d-flex align-items-center justify-content-center text-white text-center vh-100 w-100 position-relative">
                <div className="liquid-blob"></div>
                <div className="container py-5 position-relative z-index-1">
                    <h1 className="display-1 fw-bold mb-4 animate__fadeInUp">
                        Find Your Style. Discover Your Story.
                    </h1>
                    <p className="lead fw-light mt-3 mb-5 animate__fadeInUp animate__delay-1s">
                        Explore a curated collection of premium products, designed for you.
                    </p>
                    <Link to="/products" className="btn btn-light btn-lg rounded-pill shadow-lg animate__fadeInUp animate__delay-2s">
                        Start Shopping <FaArrowRight className="ms-2" />
                    </Link>
                </div>
                <div className="scroll-indicator position-absolute bottom-0 mb-5 text-white">
                    <FaChevronDown size={30} />
                </div>
            </header>

            {/* Featured Products Section */}
            <main className="container-fluid py-5 main-section">
                <div className="text-center mb-5">
                    <h2 className="fw-bold mb-2 text-dark">Handpicked for You</h2>
                    <p className="lead text-muted">A showcase of our most popular and loved products.</p>
                </div>
                <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-5 px-5">
                    {products.slice(0, 6).map((product, index) => (
                        <div key={product.id} className="col">
                            <div
                                className="card h-100 border-0 shadow-lg rounded-4 overflow-hidden product-card product-card-animation"
                                style={{ '--animation-delay': `${index * 0.1}s` }}
                            >
                                <div className="product-card-img-container">
                                    <img
                                        src={product.image_url || `https://placehold.co/400x300?text=${product.name}`}
                                        className="card-img-top"
                                        alt={product.name}
                                    />
                                </div>
                                <div className="card-body d-flex flex-column text-center p-4">
                                    <h5 className="card-title fw-bold text-dark mb-1">{product.name}</h5>
                                    <p className="card-text fs-4 fw-bold text-primary mb-3">${parseFloat(product.price).toFixed(2)}</p>
                                    <Link
                                        to={`/products/${product.id}`}
                                        className="btn btn-outline-primary mt-auto rounded-pill fw-medium"
                                    >
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </main>

            {/* Call-to-Action Section */}
            <section className="action-section text-center py-5 my-5 shadow-sm">
                <div className="container">
                    <h3 className="fw-bold mb-3">Ready to find more?</h3>
                    <p className="lead mb-4">Our full catalog is waiting for you.</p>
                    <Link to="/products" className="btn btn-light btn-lg rounded-pill shadow-sm">
                        Explore All Products
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
