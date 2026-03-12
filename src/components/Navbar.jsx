import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();
    const isActive = (path) => location.pathname.startsWith(path);

    return (
        <header className="header">
            <div className="container">
                <Link to="/" className="logo">
                    <div className="logo-text">AMARON <span>care</span></div>
                </Link>

                <button
                    className="hamburger"
                    aria-label="Toggle menu"
                    onClick={() => setMenuOpen(o => !o)}
                >
                    <span /><span /><span />
                </button>

                <nav className={`main-nav${menuOpen ? ' open' : ''}`}>
                    {/* Service Booking */}
                    <div className="nav-item">
                        <button className="nav-link">
                            Service Booking
                            <svg viewBox="0 0 10 6"><path d="M0 0l5 6 5-6z" /></svg>
                        </button>
                        <div className="dropdown-menu">
                            <Link to="/products/car-batteries">Battery Replacement</Link>
                            <Link to="/products/car-batteries">Car Battery Service</Link>
                            <Link to="/products/two-wheeler-batteries">Two-Wheeler Service</Link>
                            <Link to="/products/inverter-batteries">Inverter Battery Service</Link>
                            <Link to="#">Roadside Assistance</Link>
                        </div>
                    </div>

                    {/* Find Battery Mega-menu */}
                    <div className="nav-item">
                        <Link
                            to="/batteries"
                            className={`nav-link${isActive('/batteries') || isActive('/products') ? ' active' : ''}`}
                        >
                            Find Your Battery
                            <svg viewBox="0 0 10 6"><path d="M0 0l5 6 5-6z" /></svg>
                        </Link>
                        <div className="mega-menu">
                            <div className="mega-grid">
                                <div>
                                    <div className="mega-col-title">Vehicle Batteries</div>
                                    <Link to="/products/car-batteries">Car / SUV / MUV Batteries</Link>
                                    <Link to="/products/two-wheeler-batteries">Two-Wheeler Batteries</Link>
                                    <Link to="/products/truck-batteries">LCV / HCV Batteries</Link>
                                    <Link to="/products/tractor-batteries">Tractor Batteries</Link>
                                </div>
                                <div>
                                    <div className="mega-col-title">Home &amp; Power</div>
                                    <Link to="/products/inverter-batteries">Inverter Batteries</Link>
                                    <Link to="/products/inverter-batteries">Home UPS</Link>
                                    <div className="mega-col-title" style={{ marginTop: 16 }}>Popular Series</div>
                                    <Link to="/products/car-batteries">Amaron PRO</Link>
                                    <Link to="/products/car-batteries">Amaron Hi-Life</Link>
                                    <Link to="/products/car-batteries">Amaron FRESH</Link>
                                </div>
                                <div>
                                    <div className="mega-col-title">Help &amp; Tools</div>
                                    <Link to="/batteries">Battery Finder Tool</Link>
                                    <Link to="#">Dealer Locator</Link>
                                    <Link to="#">Know Your Battery</Link>
                                    <Link to="#">Battery Care Tips</Link>
                                    <Link to="#">FAQ</Link>
                                </div>
                                <div>
                                    <div className="mega-col-title">Services</div>
                                    <Link to="/warranty">Warranty Registration</Link>
                                    <Link to="#">AMC Plans</Link>
                                    <Link to="#">Roadside Assistance</Link>
                                    <Link to="#">Doorstep Installation</Link>
                                    <Link to="#">Battery Testing</Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="nav-item">
                        <Link to="/warranty" className="nav-link">Warranty Registration</Link>
                    </div>
                    <div className="nav-item">
                        <Link to="#" className="nav-link">Dealer Locator</Link>
                    </div>
                </nav>
            </div>
        </header>
    );
}
