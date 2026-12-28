import StayCard from "@/features/hotels/components/StayCard";

const SearchResults = ({ stays, isFirst, isLoading, failed, retry, clearAll }) => {
    if (isFirst) return <h3 className="sh-none">Opening the doors...</h3>;
    if (failed) {
        return (
            <div className="sh-none">
                <h3>The stays didn&apos;t load</h3>
                <p>Check your connection and try once more.</p>
                <button type="button" className="sh-btn" onClick={retry}>
                    Try again
                </button>
            </div>
        );
    }
    if (stays.length === 0) {
        return (
            <div className="sh-none">
                <h3>No stay matches that yet</h3>
                <p>Try another place, or loosen a filter.</p>
                <button type="button" className="sh-btn" onClick={clearAll}>
                    Clear everything
                </button>
            </div>
        );
    }
    return (
        <div className="sh-results-grid" aria-busy={isLoading}>
            {stays.map((hotel, index) => (
                <StayCard key={hotel._id} hotel={hotel} index={index} />
            ))}
        </div>
    );
};

export default SearchResults;
