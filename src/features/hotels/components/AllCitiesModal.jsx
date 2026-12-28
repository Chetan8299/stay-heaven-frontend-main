import { allCities } from "@/features/hotels/data/cities";

const AllCitiesModal = ({ toggleShowAllCities, onSelect }) => (
    <div className="landing__modal">
        <div className="landing__modal-content">
            <span className="landing__modal-close" onClick={toggleShowAllCities}>
                &times;
            </span>
            <div className="landing__modal-grid">
                {allCities?.map((city) => (
                    <div
                        key={city.name}
                        className="landing__city-item"
                        onClick={() => onSelect(city.name)}
                    >
                        <p className="landing__city-name">{city.name}</p>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

export default AllCitiesModal;
