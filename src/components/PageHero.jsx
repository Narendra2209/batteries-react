import { Link } from 'react-router-dom';

export default function PageHero({ title, subtitle, crumbs = [] }) {
    return (
        <div className="page-hero">
            <h1>{title}</h1>
            {subtitle && <p>{subtitle}</p>}
            <div className="breadcrumb">
                <Link to="/">Home</Link>
                {crumbs.map((c, i) => (
                    <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ color: 'rgba(255,255,255,0.5)' }}>›</span>
                        {c.path ? <Link to={c.path}>{c.label}</Link> : <span style={{ color: 'rgba(255,255,255,0.6)' }}>{c.label}</span>}
                    </span>
                ))}
            </div>
        </div>
    );
}
