import { useState } from 'react';
import ProductCard from './ProductCard';

export default function FilterSidebar({ products, imgSrc, filterConfig = {} }) {
    const [search, setSearch] = useState('');
    const [minWarranty, setMinWarranty] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    const [sortBy, setSortBy] = useState('price-asc');

    let filtered = products.filter(p => {
        const nameMatch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.code.toLowerCase().includes(search.toLowerCase());
        const warrantyMatch = !minWarranty || p.warranty >= parseInt(minWarranty);
        const priceMatch = !maxPrice || p.price <= parseInt(maxPrice);
        return nameMatch && warrantyMatch && priceMatch;
    });

    if (sortBy === 'price-asc') filtered = [...filtered].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') filtered = [...filtered].sort((a, b) => b.price - a.price);
    if (sortBy === 'warranty') filtered = [...filtered].sort((a, b) => b.warranty - a.warranty);

    return (
        <div className="listing-layout">
            {/* Sidebar */}
            <aside className="filter-sidebar">
                <h4>🔍 Filter Results</h4>

                <div className="filter-group">
                    <label>Search</label>
                    <input
                        type="text"
                        placeholder="e.g. Amaron PRO"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                </div>

                {filterConfig.series && (
                    <div className="filter-group">
                        <label>Battery Series</label>
                        {filterConfig.series.map(s => (
                            <div className="filter-check" key={s}><input type="checkbox" />{' '}{s}</div>
                        ))}
                    </div>
                )}

                <div className="filter-group">
                    <label>Min Warranty</label>
                    <select value={minWarranty} onChange={e => setMinWarranty(e.target.value)}>
                        <option value="">Any Warranty</option>
                        <option value="18">18+ Months</option>
                        <option value="36">36+ Months</option>
                        <option value="48">48+ Months</option>
                        <option value="60">60+ Months</option>
                        <option value="72">72+ Months</option>
                    </select>
                </div>

                <div className="filter-group">
                    <label>Max Price (₹)</label>
                    <select value={maxPrice} onChange={e => setMaxPrice(e.target.value)}>
                        <option value="">Any Price</option>
                        <option value="2000">Up to ₹2,000</option>
                        <option value="5000">Up to ₹5,000</option>
                        <option value="8000">Up to ₹8,000</option>
                        <option value="12000">Up to ₹12,000</option>
                        <option value="20000">Up to ₹20,000</option>
                        <option value="30000">Up to ₹30,000</option>
                    </select>
                </div>

                <button
                    className="btn-red"
                    style={{ width: '100%', justifyContent: 'center', marginTop: 8 }}
                    onClick={() => { setSearch(''); setMinWarranty(''); setMaxPrice(''); }}
                >
                    Reset Filters
                </button>
            </aside>

            {/* Results */}
            <div className="listing-results">
                <div className="results-header">
                    <div className="results-count">
                        <strong>{filtered.length}</strong> result(s) found. Choose the one that best suits your requirement!
                    </div>
                    <select className="sort-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
                        <option value="price-asc">Price: Low to High</option>
                        <option value="price-desc">Price: High to Low</option>
                        <option value="warranty">Warranty: Highest First</option>
                    </select>
                </div>
                <div className="products-grid">
                    {filtered.map(p => (
                        <ProductCard key={p.id} product={p} imgSrc={imgSrc} />
                    ))}
                    {filtered.length === 0 && (
                        <div style={{ gridColumn: '1/-1', textAlign: 'center', color: 'var(--mid-grey)', padding: 48 }}>
                            <p style={{ fontSize: 18 }}>😕 No batteries found matching your filters.</p>
                            <p style={{ marginTop: 8 }}>Try relaxing the filters to see more results.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
