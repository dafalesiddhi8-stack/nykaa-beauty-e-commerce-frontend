import React, { useContext, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import AuthContext from "../../context/AuthContext";

// Bootstrap CSS
import "bootstrap/dist/css/bootstrap.min.css";
// ✅ Import Bootstrap JS to enable dropdown & collapse
import "bootstrap/dist/js/bootstrap.bundle.min.js";

// Icons
import {
    FaShoppingCart,
    FaUser,
    FaHistory,
    FaSignOutAlt,
    FaPlusSquare,
} from "react-icons/fa";

// Custom CSS
import "../../styles/Navbar.css";
const adminEmails = import.meta.env.VITE_APP_ADMIN_EMAILS?.split(",") || [];


const Navbar = () => {
    const { currentUser, logoutAuth } = useContext(AuthContext);
    const navRef = useRef(null);

    // Glow Effect on Navbar
    useEffect(() => {
        const navElement = navRef.current;
        if (!navElement) return;

        const handleMouseMove = (e) => {
            const rect = navElement.getBoundingClientRect();
            const x = e.clientX - rect.left;
            navElement.style.setProperty("--x", `${x}px`);
        };

        navElement.addEventListener("mousemove", handleMouseMove);
        return () => navElement.removeEventListener("mousemove", handleMouseMove);
    }, []);

    return (
        <nav
            ref={navRef}
            className="navbar navbar-expand-lg navbar-dark-pro shadow-sm animate__fadeInDown fixed-top"
        >
            <div className="navbar-glow"></div>
            <div className="container-fluid">
                <Link className="navbar-brand fw-bold brand-link text-font" to="/Home">
                    E-Commerce
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                    aria-controls="navbarNav"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <Link className="nav-link nav-link-pro text-font" to="/products">
                                Products
                            </Link>
                        </li>

                        {currentUser ? (
                            <>
                                {adminEmails.includes(currentUser.email) && (
                                    <li className="nav-item">
                                        <Link
                                            className="nav-link nav-link-pro d-flex align-items-center text-font"
                                            to="/product-list"
                                        >
                                            <FaPlusSquare className="me-2 icon-pro" /> Product List
                                        </Link>
                                    </li>
                                )}

                                <li className="nav-item">
                                    <Link
                                        className="nav-link nav-link-pro d-flex align-items-center text-font"
                                        to="/carts"
                                    >
                                        <FaShoppingCart className="me-2 icon-pro" /> Cart
                                    </Link>
                                </li>

                                <li className="nav-item">
                                    <Link
                                        className="nav-link nav-link-pro d-flex align-items-center text-font"
                                        to="/order-history"
                                    >
                                        <FaHistory className="me-2 icon-pro" /> Orders
                                    </Link>
                                </li>

                                <li className="nav-item dropdown">
                                    <a
                                        className="nav-link nav-link-pro dropdown-toggle d-flex align-items-center text-font"
                                        href="#"
                                        id="navbarDropdown"
                                        role="button"
                                        data-bs-toggle="dropdown"
                                        aria-expanded="false"
                                    >
                                        <FaUser className="me-2 icon-pro" /> {currentUser.email}
                                    </a>
                                    <ul
                                        className="dropdown-menu dropdown-menu-end dropdown-menu-pro"
                                        aria-labelledby="navbarDropdown"
                                    >
                                        <li>
                                            <Link
                                                className="dropdown-item dropdown-item-pro text-font"
                                                to="/profile"
                                            >
                                                Profile
                                            </Link>
                                        </li>
                                        <li>
                                            <hr className="dropdown-divider" />
                                        </li>
                                        <li>
                                            <button
                                                className="dropdown-item dropdown-item-pro text-danger text-font"
                                                onClick={logoutAuth}
                                            >
                                                <FaSignOutAlt className="me-2 icon-pro" /> Logout
                                            </button>
                                        </li>
                                    </ul>
                                </li>
                            </>
                        ) : (
                            <>
                                <li className="nav-item">
                                    <Link
                                        className="btn btn-outline-light nav-btn-pro me-2 text-font"
                                        to="/login"
                                    >
                                        Login
                                    </Link>
                                </li>
                                <li className="nav-item">
                                    <Link
                                        className="btn btn-primary nav-btn-pro text-font"
                                        to="/register"
                                    >
                                        Register
                                    </Link>
                                </li>
                            </>
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
