const CityItem = ({ city, onSelect }) => (
    <div className="landing__city-item" onClick={() => onSelect(city.name)}>
        <img src={city.image} alt={city.name} className="landing__city-image m-auto" />
        <p className="landing__city-name">{city.name}</p>
    </div>
);

export default CityItem;
