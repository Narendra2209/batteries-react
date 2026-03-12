import { Link } from 'react-router-dom';
import { brandSeries } from '../data/products';

const categories = [
    { icon: '🚗', name: 'Car / SUV / MUV', path: '/products/car-batteries' },
    { icon: '🏍️', name: 'Two-Wheeler', path: '/products/two-wheeler-batteries' },
    { icon: '🛺', name: 'Three-Wheeler', path: '/products/car-batteries' },
    { icon: '🚛', name: 'LCV / HCV Trucks', path: '/products/truck-batteries' },
    { icon: '🚜', name: 'Tractor', path: '/products/tractor-batteries' },
    { icon: '⚡', name: 'Inverter Battery', path: '/products/inverter-batteries' },
    { icon: '🔌', name: 'Genset / Generator', path: '/products/truck-batteries' },
];

export default function CategoryGrid() {
    return (
        <>
            {/* Category Icons */}
            <section className="categories">
                <div className="container">
                    <div className="text-center">
                        <h2 className="section-title">Browse by <span>Category</span></h2>
                        <p style={{ color: 'var(--mid-grey)', marginTop: 8, fontSize: 14 }}>
                            Choose the right battery for your vehicle or power need
                        </p>
                    </div>
                    <div className="cat-grid">
                        {categories.map(cat => (
                            <Link key={cat.name} to={cat.path} className="cat-card">
                                <div className="cat-icon">{cat.icon}</div>
                                <div className="cat-name">{cat.name}</div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Brand Series */}
            <section className="brands">
                <div className="container">
                    <div className="text-center">
                        <h2 className="section-title">Our Battery <span>Series</span></h2>
                        <p style={{ color: 'var(--mid-grey)', marginTop: 8, fontSize: 14 }}>
                            Engineered for India's extreme conditions
                        </p>
                    </div>
                    <div className="brands-grid">
                        {brandSeries.map(b => (
                            <Link key={b.name} to={b.path} className="brand-card">
                                <strong>{b.name}</strong>
                                <span>{b.sub}</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
