import PageHero from '../components/PageHero';
import FilterSidebar from '../components/FilterSidebar';
import { inverterBatteries } from '../data/products';
import inverterImg from '../assets/images/inverter_battery.png';

export default function InverterPage() {
    return (
        <>
            <PageHero
                title="Inverter Battery Catalogue"
                subtitle="Amaron FLO & CURRENT — Reliable power backup for your home"
                crumbs={[
                    { label: 'Batteries', path: '/batteries' },
                    { label: 'Inverter Batteries' },
                ]}
            />
            <div className="container">
                <FilterSidebar
                    products={inverterBatteries}
                    imgSrc={inverterImg}
                    filterConfig={{ series: ['Amaron FLO', 'Amaron CURRENT'] }}
                />
            </div>
        </>
    );
}
