import { cityPosters } from "@/features/home/art/cityPosters";
import useCityPicker from "@/features/home/hooks/useCityPicker";
import { allCities, cities } from "@/features/hotels/data/cities";
import Art from "@/shared/components/Art";
import PopHeading from "@/shared/components/PopHeading";

const moreCities = allCities.slice(cities.length);

const CityPicker = ({ hotels, onSearch }) => {
    const { city, setCity, buttonText, posterRef } = useCityPicker(hotels);
    const poster = cityPosters[city];

    return (
        <section
            id="cities"
            className="sh-band sh-scallop sh-cities"
            style={{ "--band": poster.color }}
        >
            <div className="sh-in sh-cities-grid">
                <div>
                    <PopHeading className="sh-small-heading">
                        Where are you waking up?
                    </PopHeading>
                    <div className="sh-names" data-names>
                        {cities.map(({ name }) => (
                            <button
                                type="button"
                                key={name}
                                aria-pressed={name === city}
                                onClick={() => setCity(name)}
                                onPointerEnter={(e) =>
                                    e.pointerType === "mouse" && setCity(name)
                                }
                            >
                                {name}
                            </button>
                        ))}
                    </div>
                    <details className="sh-more-cities">
                        <summary>View more cities</summary>
                        <div>
                            {moreCities.map(({ name }) => (
                                <button
                                    type="button"
                                    key={name}
                                    onClick={() => onSearch(name)}
                                >
                                    {name}
                                </button>
                            ))}
                        </div>
                    </details>
                </div>
                <div className="sh-postcard" ref={posterRef}>
                    <Art
                        markup={poster.art}
                        viewBox="0 0 400 400"
                        label={`Poster of ${city}`}
                    />
                    <div>
                        <h3>{city}</h3>
                        <button
                            type="button"
                            className="sh-btn"
                            onClick={() => onSearch(city)}
                        >
                            {buttonText}
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CityPicker;
