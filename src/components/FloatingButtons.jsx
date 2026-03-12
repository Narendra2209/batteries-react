export default function FloatingButtons() {
    return (
        <div className="floating-action">
            <a
                href="https://wa.me/917044000000"
                className="fab-btn fab-whatsapp"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
            >
                💬
            </a>
            <a
                href="tel:18001035454"
                className="fab-btn fab-call"
                aria-label="Call Us"
            >
                📞
            </a>
        </div>
    );
}
