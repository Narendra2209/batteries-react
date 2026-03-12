import PageHero from '../components/PageHero';
import FilterSidebar from '../components/FilterSidebar';
import { carBatteries } from '../data/products';
import carImg from '../assets/images/car_battery.png';

export default function CarBatteriesPage() {
    return (
        <>
            <PageHero
                title="Car Battery Catalogue"
                subtitle="Find the perfect battery for your car — lowest prices, longest warranty, doorstep delivery"
                crumbs={[
                    { label: 'Batteries', path: '/batteries' },
                    { label: 'Car Batteries' },
                ]}
            />
            <div className="container">
                <FilterSidebar
                    products={carBatteries}
                    imgSrc={carImg}
                    filterConfig={{ series: ['Amaron PRO', 'Amaron Hi-Life', 'Amaron FRESH'] }}
                />
            </div>
        </>
    );
}
