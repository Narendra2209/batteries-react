export default function TopBar() {
    return (
        <div className="top-bar">
            <div className="container">
                <div className="top-bar-left">
                    <a href="https://wa.me/917044000000" className="contact-item">
                        💬 WhatsApp: 70440 00000
                    </a>
                    <div className="top-bar-divider" />
                    <a href="tel:18001035454" className="contact-item">
                        ☎️ Toll-Free: 1800-103-5454
                    </a>
                </div>
                <div className="top-bar-right">
                    <a href="/warranty">AMC Registration</a>
                    <div className="top-bar-divider" />
                    <a href="/know-battery">Know Your Battery</a>
                    <div className="top-bar-divider" />
                    <a href="/battery-care">Battery Care</a>
                    <div className="top-bar-divider" />
                    <a href="/faq">FAQ</a>
                </div>
            </div>
        </div>
    );
}
