import { Link } from 'react-router-dom';
import serviceBanner from '../assets/images/service_banner.png';

export default function InfoBanner() {
    return (
        <div
            className="info-banner"
            style={{ backgroundImage: `url(${serviceBanner})` }}
        >
            <div className="container">
                <div className="info-card-row">
                    <div className="info-card">
                        <h3>Know Your <span>Battery</span></h3>
                        <p>
                            The battery is the lifeline of your vehicle! From CCA ratings to reserve capacity,
                            understand the spec sheet and choose smarter. Know it inside out!
                        </p>
                        <Link to="#" className="info-link">Click Here →</Link>
                    </div>
                    <div className="info-card">
                        <h3>Battery <span>Care</span></h3>
                        <p>
                            Prolong the life of your battery by following our easy-to-do maintenance tips!
                            Proper care saves money and ensures reliable power whenever you need it.
                        </p>
                        <Link to="#" className="info-link">Click Here →</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
