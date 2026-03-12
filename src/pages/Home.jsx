import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import BatteryFinder from '../components/BatteryFinder';
import CategoryGrid from '../components/CategoryGrid';
import InfoBanner from '../components/InfoBanner';
import ProductCard from '../components/ProductCard';
import { carBatteries, bikerBatteries, inverterBatteries } from '../data/products';
import carImg from '../assets/images/car_battery.png';
import bikeImg from '../assets/images/bike_battery.png';
import inverterImg from '../assets/images/inverter_battery.png';

const whyItems = [
    { icon: '🛡️', title: 'Trusted Since 2000', text: 'Over 20 years of powering vehicles across India with unmatched reliability.' },
    { icon: '⚡', title: 'Superior Technology', text: 'SilvenX & PowerStack plates for extreme heat tolerance and long service life.' },
    { icon: '🚗', title: 'Doorstep Service', text: 'Battery replacement at your home or office — same day service in most cities.' },
    { icon: '🔒', title: 'Up to 72 Month Warranty', text: 'Industry\'s longest warranty ensures you never worry about battery failure.' },
];

export default function Home() {
    return (
        <>
            <Hero />
            <BatteryFinder />
            <CategoryGrid />

            {/* Featured Car Batteries */}
            <section className="products-section">
                <div className="container">
                    <div className="products-header">
                        <h2 className="section-title">Car <span>Batteries</span></h2>
                        <Link to="/products/car-batteries" className="view-all">View All →</Link>
                    </div>
                    <div className="products-grid">
                        {carBatteries.slice(0, 4).map(p => (
                            <ProductCard key={p.id} product={p} imgSrc={carImg} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Bike Batteries */}
            <section className="products-section" style={{ background: 'var(--light-grey)' }}>
                <div className="container">
                    <div className="products-header">
                        <h2 className="section-title">Two-Wheeler <span>Batteries</span></h2>
                        <Link to="/products/two-wheeler-batteries" className="view-all">View All →</Link>
                    </div>
                    <div className="products-grid">
                        {bikerBatteries.slice(0, 4).map(p => (
                            <ProductCard key={p.id} product={p} imgSrc={bikeImg} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Inverter Batteries */}
            <section className="products-section">
                <div className="container">
                    <div className="products-header">
                        <h2 className="section-title">Inverter <span>Batteries</span></h2>
                        <Link to="/products/inverter-batteries" className="view-all">View All →</Link>
                    </div>
                    <div className="products-grid">
                        {inverterBatteries.slice(0, 4).map(p => (
                            <ProductCard key={p.id} product={p} imgSrc={inverterImg} />
                        ))}
                    </div>
                </div>
            </section>

            <InfoBanner />

            {/* Why Amaron */}
            <section className="why-section">
                <div className="container">
                    <div className="text-center">
                        <h2 className="section-title">Why <span>Amaron?</span></h2>
                    </div>
                    <div className="why-grid">
                        {whyItems.map(w => (
                            <div className="why-card" key={w.title}>
                                <div className="why-icon">{w.icon}</div>
                                <h4>{w.title}</h4>
                                <p>{w.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
