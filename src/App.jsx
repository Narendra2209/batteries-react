import { BrowserRouter, Routes, Route, ScrollRestoration } from 'react-router-dom';
import { CartProvider, useCart } from './context/CartContext';
import TopBar from './components/TopBar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';

import Home from './pages/Home';
import BatteriesPage from './pages/BatteriesPage';
import CarBatteriesPage from './pages/CarBatteriesPage';
import TwoWheelerPage from './pages/TwoWheelerPage';
import InverterPage from './pages/InverterPage';
import TruckPage from './pages/TruckPage';
import TractorPage from './pages/TractorPage';
import WarrantyPage from './pages/WarrantyPage';

import './styles/main.css';

function CartToast() {
    const { toast } = useCart();
    if (!toast) return null;
    return <div className="cart-toast">{toast}</div>;
}

function AppLayout() {
    return (
        <>
            <TopBar />
            <Navbar />
            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/batteries" element={<BatteriesPage />} />
                    <Route path="/products/car-batteries" element={<CarBatteriesPage />} />
                    <Route path="/products/two-wheeler-batteries" element={<TwoWheelerPage />} />
                    <Route path="/products/inverter-batteries" element={<InverterPage />} />
                    <Route path="/products/truck-batteries" element={<TruckPage />} />
                    <Route path="/products/tractor-batteries" element={<TractorPage />} />
                    <Route path="/warranty" element={<WarrantyPage />} />
                    <Route path="*" element={
                        <div style={{ textAlign: 'center', padding: '80px 24px' }}>
                            <h2 style={{ fontSize: 32, color: 'var(--red)' }}>404</h2>
                            <p style={{ marginTop: 12, color: 'var(--mid-grey)' }}>Page not found.</p>
                            <a href="/" className="btn-red" style={{ marginTop: 24, display: 'inline-flex' }}>Go Home</a>
                        </div>
                    } />
                </Routes>
            </main>
            <Footer />
            <FloatingButtons />
            <CartToast />
        </>
    );
}

export default function App() {
    return (
        <CartProvider>
            <BrowserRouter>
                <AppLayout />
            </BrowserRouter>
        </CartProvider>
    );
}
