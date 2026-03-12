import PageHero from '../components/PageHero';
import FilterSidebar from '../components/FilterSidebar';
import { truckBatteries } from '../data/products';
import truckImg from '../assets/images/truck_battery.png';

export default function TruckPage() {
    return (
        <>
            <PageHero
                title="LCV / HCV Truck Battery Catalogue"
                subtitle="Heavy-duty Amaron batteries for trucks, buses, and commercial vehicles"
                crumbs={[
                    { label: 'Batteries', path: '/batteries' },
                    { label: 'Truck / HCV Batteries' },
                ]}
            />
            <div className="container">
                <FilterSidebar
                    products={truckBatteries}
                    imgSrc={truckImg}
                    filterConfig={{ series: ['Amaron PRO', 'Amaron PRO BUS'] }}
                />
            </div>
        </>
    );
}
