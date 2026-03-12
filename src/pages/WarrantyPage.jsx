import PageHero from '../components/PageHero';

export default function WarrantyPage() {
    return (
        <>
            <PageHero
                title="Warranty Registration"
                subtitle="Register your Amaron battery and get a paperless digital warranty"
                crumbs={[{ label: 'Warranty Registration' }]}
            />
            <div className="container" style={{ padding: '56px 24px', maxWidth: 700 }}>
                <div style={{ background: 'white', borderRadius: 10, padding: 40, boxShadow: '0 2px 12px rgba(0,0,0,0.1)' }}>
                    <h2 style={{ color: 'var(--black)', marginBottom: 24, fontWeight: 800 }}>Register Your Battery</h2>
                    <form onSubmit={e => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                        {[
                            { label: 'Full Name', id: 'name', type: 'text', placeholder: 'e.g. Rajesh Kumar' },
                            { label: 'Mobile Number', id: 'mobile', type: 'tel', placeholder: '+91 98765 43210' },
                            { label: 'Email Address', id: 'email', type: 'email', placeholder: 'you@example.com' },
                            { label: 'Battery Model No.', id: 'model', type: 'text', placeholder: 'e.g. AM-PRO-55B24R' },
                            { label: 'Date of Purchase', id: 'dop', type: 'date' },
                            { label: 'Dealer Name / City', id: 'dealer', type: 'text', placeholder: 'e.g. Battery World, Chennai' },
                        ].map(f => (
                            <div key={f.id}>
                                <label htmlFor={f.id} style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6, color: 'var(--dark-grey)' }}>
                                    {f.label}
                                </label>
                                <input
                                    id={f.id}
                                    type={f.type}
                                    placeholder={f.placeholder}
                                    style={{ width: '100%', padding: '12px 14px', border: '1px solid var(--border)', borderRadius: 6, fontSize: 14, fontFamily: 'inherit' }}
                                />
                            </div>
                        ))}
                        <button type="submit" className="btn-red" style={{ justifyContent: 'center', marginTop: 8, width: '100%' }}>
                            Submit Registration
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
}
