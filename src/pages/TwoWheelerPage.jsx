import PageHero from '../components/PageHero';
import FilterSidebar from '../components/FilterSidebar';
import { bikerBatteries } from '../data/products';
import bikeImg from '../assets/images/bike_battery.png';

export default function TwoWheelerPage() {
    return (
        <>
            <PageHero
                title="Two-Wheeler Battery Catalogue"
                subtitle="Amaron GO — The most reliable bike & scooter battery in India"
                crumbs={[
                    { label: 'Batteries', path: '/batteries' },
                    { label: 'Two-Wheeler Batteries' },
                ]}
            />
            <div className="container">
                <FilterSidebar
                    products={bikerBatteries}
                    imgSrc={bikeImg}
                    filterConfig={{ series: ['Amaron GO', 'Amaron GO PRO'] }}
                />
            </div>
        </>
    );
}
