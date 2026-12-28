import CityItem from "@/features/hotels/components/CityItem";
import { cities } from "@/features/hotels/data/cities";

const CityGrid = ({ onSelect, toggleShowAllCities }) => (
    <div className="landing__hero">
        <div className="landing__city-container">
            <div className="landing__city-grid">
                {cities.map((city) => (
                    <CityItem key={city.name} city={city} onSelect={onSelect} />
                ))}
            </div>
            <button className="landing__view-all-cities" onClick={toggleShowAllCities}>
                View All Cities
            </button>
        </div>
    </div>
);

export default CityGrid;
