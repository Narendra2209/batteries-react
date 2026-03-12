import PageHero from '../components/PageHero';
import FilterSidebar from '../components/FilterSidebar';
import { tractorBatteries } from '../data/products';
import tractorImg from '../assets/images/tractor_battery.png';

export default function TractorPage() {
    return (
        <>
            <PageHero
                title="Tractor & Farm Battery Catalogue"
                subtitle="Amaron HARVEST — Engineered for India's agricultural machines"
                crumbs={[
                    { label: 'Batteries', path: '/batteries' },
                    { label: 'Tractor Batteries' },
                ]}
            />
            <div className="container">
                <FilterSidebar
                    products={tractorBatteries}
                    imgSrc={tractorImg}
                    filterConfig={{ series: ['Amaron HARVEST'] }}
                />
            </div>
        </>
    );
}
