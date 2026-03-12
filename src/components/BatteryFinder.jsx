import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { carModels } from '../data/products';

export default function BatteryFinder() {
    const navigate = useNavigate();
    const [vehicleType, setVehicleType] = useState('');
    const [brand, setBrand] = useState('');
    const [model, setModel] = useState('');
    const [fuel, setFuel] = useState('');

    const vehicleRouteMap = {
        car: '/products/car-batteries',
        bike: '/products/two-wheeler-batteries',
        truck: '/products/truck-batteries',
        tractor: '/products/tractor-batteries',
        inverter: '/products/inverter-batteries',
    };

    const handleSearch = () => {
        if (!vehicleType) return;
        navigate(vehicleRouteMap[vehicleType] || '/batteries');
    };

    return (
        <section className="battery-finder">
            <div className="container">
                <div className="finder-inner">
                    <div className="finder-label">Find Your <span>Battery</span></div>
                    <div className="finder-selects">
                        <select
                            value={vehicleType}
                            onChange={e => { setVehicleType(e.target.value); setBrand(''); setModel(''); }}
                        >
                            <option value="">Select Vehicle Type</option>
                            <option value="car">Car / SUV / MUV</option>
                            <option value="bike">Two-Wheeler</option>
                            <option value="truck">LCV / HCV</option>
                            <option value="tractor">Tractor</option>
                            <option value="inverter">Inverter / UPS</option>
                        </select>

                        <select value={brand} onChange={e => { setBrand(e.target.value); setModel(''); }}>
                            <option value="">Select Brand / Make</option>
                            {Object.keys(carModels).map(b => <option key={b}>{b}</option>)}
                        </select>

                        <select value={model} onChange={e => setModel(e.target.value)}>
                            <option value="">Select Model</option>
                            {brand && carModels[brand]?.map(m => <option key={m}>{m}</option>)}
                        </select>

                        <select value={fuel} onChange={e => setFuel(e.target.value)}>
                            <option value="">Select Fuel Type</option>
                            <option>Petrol</option>
                            <option>Diesel</option>
                            <option>Electric Hybrid</option>
                            <option>CNG</option>
                        </select>
                    </div>
                    <button className="finder-btn" onClick={handleSearch}>🔍 Search</button>
                </div>
            </div>
        </section>
    );
}
