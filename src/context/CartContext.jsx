import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
    const [cart, setCart] = useState(() => {
        try { return JSON.parse(localStorage.getItem('amaron_cart') || '[]'); }
        catch { return []; }
    });
    const [toast, setToast] = useState(null);

    useEffect(() => {
        localStorage.setItem('amaron_cart', JSON.stringify(cart));
    }, [cart]);

    const addToCart = useCallback((name, price) => {
        setCart(prev => {
            const existing = prev.find(i => i.name === name);
            if (existing) return prev.map(i => i.name === name ? { ...i, qty: i.qty + 1 } : i);
            return [...prev, { name, price, qty: 1 }];
        });
        setToast(`✅ "${name}" added to cart!`);
        setTimeout(() => setToast(null), 2500);
    }, []);

    const removeFromCart = useCallback((name) => {
        setCart(prev => prev.filter(i => i.name !== name));
    }, []);

    const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, cartCount, toast }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error('useCart must be inside CartProvider');
    return ctx;
}
