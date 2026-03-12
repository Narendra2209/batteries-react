import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <div className="logo-text">AMARON <span>care</span></div>
                        <p>India's most trusted battery brand since 2000. Powering millions of vehicles across the country.</p>
                        <div className="footer-contact">
                            <div className="footer-contact-item">💬 WhatsApp: 70440 00000</div>
                            <div className="footer-contact-item">☎️ Toll-Free: 1800-103-5454</div>
                            <div className="footer-contact-item">✉️ care@amaron.com</div>
                        </div>
                    </div>

                    <div className="footer-col">
                        <h5>Battery Types</h5>
                        <ul>
                            <li><Link to="/products/car-batteries">Car / SUV Batteries</Link></li>
                            <li><Link to="/products/two-wheeler-batteries">Two-Wheeler Batteries</Link></li>
                            <li><Link to="/products/inverter-batteries">Inverter Batteries</Link></li>
                            <li><Link to="/products/truck-batteries">LCV / HCV Batteries</Link></li>
                            <li><Link to="/products/tractor-batteries">Tractor Batteries</Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h5>Battery Series</h5>
                        <ul>
                            <li><strong>Amaron PRO</strong></li>
                            <li><Link to="/products/car-batteries">Car &amp; SUV — 60mo</Link></li>
                            <li><strong>Amaron Hi-Life</strong></li>
                            <li><Link to="/products/car-batteries">Premium — 72mo</Link></li>
                            <li><strong>Amaron FRESH</strong></li>
                            <li><Link to="/products/car-batteries">Economy — 36mo</Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h5>Services</h5>
                        <ul>
                            <li><Link to="/warranty">Warranty Registration</Link></li>
                            <li><Link to="#">Dealer Locator</Link></li>
                            <li><Link to="#">Service Booking</Link></li>
                            <li><Link to="#">Roadside Assistance</Link></li>
                            <li><Link to="#">Doorstep Installation</Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h5>Help &amp; Info</h5>
                        <ul>
                            <li><Link to="#">Know Your Battery</Link></li>
                            <li><Link to="#">Battery Care Tips</Link></li>
                            <li><Link to="#">How to Read a Battery Label</Link></li>
                            <li><Link to="#">FAQ</Link></li>
                            <li><Link to="#">Privacy Policy</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>© {new Date().getFullYear()} Amaron Care. All rights reserved. Part of Amara Raja Batteries Ltd.</p>
                    <div className="social-links">
                        <a href="https://facebook.com" aria-label="Facebook">f</a>
                        <a href="https://instagram.com" aria-label="Instagram">📷</a>
                        <a href="https://youtube.com" aria-label="YouTube">▶</a>
                        <a href="https://twitter.com" aria-label="Twitter">𝕏</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
