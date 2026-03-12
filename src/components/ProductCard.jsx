import { useRef, useEffect } from 'react';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product, imgSrc }) {
    const { addToCart } = useCart();
    const cardRef = useRef(null);

    // Intersection Observer for fade-in animation
    useEffect(() => {
        const el = cardRef.current;
        if (!el) return;
        const obs = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) { el.style.opacity = '1'; el.style.transform = 'translateY(0)'; } },
            { threshold: 0.15 }
        );
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.45s ease, transform 0.45s ease';
        obs.observe(el);
        return () => obs.disconnect();
    }, []);

    return (
        <div className="product-card" ref={cardRef}>
            <div className="product-img">
                <img src={imgSrc} alt={`${product.name} ${product.code}`} loading="lazy" />
            </div>
            <div className="product-body">
                <div className="product-name">{product.name}</div>
                <div className="product-code">({product.code})</div>
                <div className="product-warranty">{product.warranty} Month Warranty*</div>
                <ul className="product-features">
                    {product.features.map((f, i) => <li key={i}>{f}</li>)}
                </ul>
                <div className="product-price">
                    ₹ {product.price.toLocaleString('en-IN')}
                    <small>MRP • Price inclusive of taxes</small>
                </div>
            </div>
            <div className="product-actions">
                <button
                    className="btn-get"
                    onClick={() => addToCart(`${product.name} ${product.code}`, product.price)}
                >
                    Get It!
                </button>
                <button className="btn-wishlist" title="Wishlist">♡</button>
            </div>
        </div>
    );
}
