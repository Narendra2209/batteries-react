import { Link } from 'react-router-dom';
import BatteryFinder from '../components/BatteryFinder';
import PageHero from '../components/PageHero';

const allCategories = [
    { icon: '🚗', name: 'Car / SUV / MUV', desc: '12 batteries available', path: '/products/car-batteries' },
    { icon: '🏍️', name: 'Two-Wheeler', desc: 'Bikes & Scooters — 8 batteries', path: '/products/two-wheeler-batteries' },
    { icon: '🛺', name: 'Three-Wheeler', desc: 'Auto Rickshaws — 4 batteries', path: '/products/car-batteries' },
    { icon: '🚛', name: 'LCV / HCV Trucks', desc: 'Commercial vehicles — 6', path: '/products/truck-batteries' },
    { icon: '🚜', name: 'Tractor / Farm', desc: 'Agriculture — 5 batteries', path: '/products/tractor-batteries' },
    { icon: '⚡', name: 'Inverter / UPS', desc: 'Power backup — 8 batteries', path: '/products/inverter-batteries' },
    { icon: '🔌', name: 'Genset / Generator', desc: 'Industrial — 4 batteries', path: '/products/truck-batteries' },
];

export default function BatteriesPage() {
    return (
        <>
            <PageHero
                title="Find Your Battery"
                subtitle="Choose the right Amaron battery for your vehicle or power backup need"
                crumbs={[{ label: 'Batteries' }]}
            />
            <BatteryFinder />

            <section style={{ padding: '56px 0' }}>
                <div className="container">
                    <div className="text-center">
                        <h2 className="section-title">Browse by <span>Vehicle Type</span></h2>
                        <p style={{ color: '#666', marginTop: 8, fontSize: 14 }}>
                            Select a category below to see all available batteries
                        </p>
                    </div>
                    <div className="battery-category-grid">
                        {allCategories.map(cat => (
                            <Link key={cat.name} to={cat.path} className="battery-cat-row">
                                <div className="cat-emoji">{cat.icon}</div>
                                <div>
                                    <strong>{cat.name}</strong>
                                    <small>{cat.desc}</small>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
