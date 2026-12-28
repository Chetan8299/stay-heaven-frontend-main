import { ResultCard } from "@/features/hotels/components/Search.styles";
import { formatAmount } from "@/shared/lib/format";

const SearchResultCard = ({ hotel, openHotel }) => (
    <ResultCard className="animate-fadeIn">
        <img src={hotel.images[0]} alt={hotel.title} className="result-card-image" />
        <div className="result-card-content">
            <h3>{hotel.title}</h3>
            <p>₹ {formatAmount(hotel.price)}</p>
            <button className="result-card-button" onClick={() => openHotel(hotel._id)}>
                View Details
            </button>
        </div>
    </ResultCard>
);

export default SearchResultCard;
