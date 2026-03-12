import { Link } from 'react-router-dom';
import heroTech from '../assets/images/hero_technician.png';
import serviceBanner from '../assets/images/service_banner.png';

export default function Hero() {
    return (
        <section className="hero">
            {/* Left — Technician Photo */}
            <div
                className="hero-image"
                style={{ backgroundImage: `url(${heroTech})` }}
                aria-hidden="true"
            />

            {/* Center — CTA Content */}
            <div
                className="hero-content"
                style={{ backgroundImage: `url(${serviceBanner})` }}
            >
                <p className="hero-eyebrow">India's Most Trusted Battery Brand</p>
                <h1 className="hero-title">
                    Power That <span style={{ color: 'var(--red)' }}>Never Quits</span>
                </h1>
                <p className="hero-subtitle">
                    Premium batteries for every vehicle. Doorstep delivery &amp; installation available.
                </p>

                <div className="hero-cta-row">
                    <Link to="/products/car-batteries" className="hero-cta-card">
                        <svg viewBox="0 0 24 24">
                            <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13 8 13.67 8 14.5 7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z" />
                        </svg>
                        <div className="cta-text">
                            <div className="cta-label">Need</div>
                            <div className="cta-title">Car Battery Service?<br /><small style={{ fontSize: 11, opacity: 0.85 }}>Doorstep Service Available</small></div>
                        </div>
                    </Link>

                    <Link to="/products/inverter-batteries" className="hero-cta-card">
                        <svg viewBox="0 0 24 24">
                            <path d="M10 2v3H7l5 7-5 7h3v3l7-10z" />
                        </svg>
                        <div className="cta-text">
                            <div className="cta-label">Need</div>
                            <div className="cta-title">Inverter Battery Service?<br /><small style={{ fontSize: 11, opacity: 0.85 }}>Home Delivery &amp; Installation</small></div>
                        </div>
                    </Link>
                </div>

                <div className="hero-badges">
                    <div className="hero-badge">
                        <svg viewBox="0 0 24 24"><path d="M12 2L3 7l1.63 9.27L12 22l7.37-5.73L21 7z" /></svg>
                        Quick Response
                    </div>
                    <div className="hero-badge">
                        <svg viewBox="0 0 24 24"><path d="M13 2.05v2.02c3.95.49 7 3.85 7 7.93 0 3.21-1.81 6-4.72 7.72L13 17v5h5l-1.22-1.22C19.91 19.07 22 15.76 22 12c0-5.18-3.94-9.45-9-9.95zm-2 0C5.94 2.55 2 6.82 2 12c0 3.76 2.09 7.07 5.22 8.78L6 22h5v-5l-2.28 2.72C7.01 18.6 6 15.67 6 12c0-3.5 1.32-6.69 3.47-9.02L11 2.05z" /></svg>
                        Immediate Assistance
                    </div>
                    <div className="hero-badge">
                        <svg viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" /></svg>
                        Assured Safety
                    </div>
                    <div className="hero-badge">
                        <svg viewBox="0 0 24 24"><path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zm-.5 1.5l1.96 2.5H17V9.5h2.5zM6 18c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm2.22-3c-.55-.61-1.35-1-2.22-1s-1.67.39-2.22 1H3V6h12v9H8.22zm9.78 3c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z" /></svg>
                        Doorstep Service
                    </div>
                </div>

                <p className="hero-note">
                    Service available in select cities between 8am &amp; 8pm. Timings may vary city-wise. Conditions apply.
                </p>
            </div>

            {/* Right Sidebar */}
            <div className="hero-sidebar">
                <Link to="/batteries" className="sidebar-card">
                    <div className="sidebar-title">FIND YOUR <span>BATTERY</span></div>
                    <div className="sidebar-desc">Need to find the best battery for your vehicle or home?</div>
                    <span className="sidebar-link">Click here →</span>
                </Link>
                <Link to="#" className="sidebar-card">
                    <div className="sidebar-title"><span>FIND A</span> DEALER</div>
                    <div className="sidebar-desc">Locate your nearest Amaron dealer.</div>
                    <span className="sidebar-link">Click here →</span>
                </Link>
                <Link to="/warranty" className="sidebar-card red-card">
                    <div className="sidebar-title">REGISTER YOUR <span>BATTERY</span></div>
                    <div className="sidebar-desc">Register &amp; get paperless digital warranty.</div>
                    <span className="sidebar-link">Click here →</span>
                </Link>
            </div>
        </section>
    );
}
