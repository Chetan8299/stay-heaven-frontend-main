import { ArrowLeft, ArrowRight } from "lucide-react";
import { SORTS } from "@/features/hotels/lib/pickStays";
import useCarousel from "@/features/home/hooks/useCarousel";
import PopHeading from "@/shared/components/PopHeading";
import StayCard from "@/features/hotels/components/StayCard";

const Stays = ({
    isLoading,
    stays,
    hasHotels,
    hotelCities,
    sort,
    setSort,
    cityFilter,
    setCityFilter,
    clearFilters,
    seeAll,
}) => {
    const { rowRef, move, handleKeys } = useCarousel(
        stays.map(({ _id }) => _id).join(),
    );

    return (
        <section id="stays" className="sh-band sh-stays">
            <div className="sh-head">
                <PopHeading>Stays with some character</PopHeading>
                <p className="sh-lead">
                    Every one of these is open for booking. Pick a door and have a look
                    inside.
                </p>
            </div>
            <div className="sh-bar">
                {Object.entries(SORTS).map(([key, { label }]) => (
                    <button
                        type="button"
                        key={key}
                        className="sh-chip"
                        aria-pressed={key === sort}
                        onClick={() => setSort(key)}
                    >
                        {label}
                    </button>
                ))}
                <select
                    aria-label="City"
                    value={cityFilter}
                    onChange={(e) => setCityFilter(e.target.value)}
                >
                    <option value="">All cities</option>
                    {hotelCities.map((city) => (
                        <option key={city}>{city}</option>
                    ))}
                </select>
                <div className="sh-arrows">
                    <button
                        type="button"
                        aria-label="Previous stays"
                        onClick={() => move(-1)}
                    >
                        <ArrowLeft strokeWidth={3} />
                    </button>
                    <button
                        type="button"
                        aria-label="Next stays"
                        onClick={() => move(1)}
                    >
                        <ArrowRight strokeWidth={3} />
                    </button>
                </div>
            </div>
            <div data-slide>
                {stays.length > 0 && (
                    <div
                        className="sh-row"
                        ref={rowRef}
                        role="group"
                        aria-label="Stays"
                        tabIndex={0}
                        onKeyDown={handleKeys}
                    >
                        {stays.map((hotel, index) => (
                            <StayCard key={hotel._id} hotel={hotel} index={index} />
                        ))}
                        <button type="button" className="sh-see-all" onClick={seeAll}>
                            See every stay
                            <ArrowRight strokeWidth={3} />
                        </button>
                    </div>
                )}
                {stays.length === 0 && (
                    <div className="sh-none" role="status">
                        {isLoading && <h3>Opening the doors...</h3>}
                        {!isLoading && !hasHotels && (
                            <>
                                <h3>No stays to show right now</h3>
                                <p>Please check back in a little while.</p>
                            </>
                        )}
                        {!isLoading && hasHotels && (
                            <>
                                <h3>No stay does all of that yet</h3>
                                <p>Loosen a filter and the doors open again.</p>
                                <button
                                    type="button"
                                    className="sh-btn"
                                    onClick={clearFilters}
                                >
                                    Clear all filters
                                </button>
                            </>
                        )}
                    </div>
                )}
            </div>
        </section>
    );
};

export default Stays;
