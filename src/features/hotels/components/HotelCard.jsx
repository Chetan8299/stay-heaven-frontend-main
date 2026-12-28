import StarRating from "@/features/hotels/components/StarRating";
import { formatAmount } from "@/shared/lib/format";

const HotelCard = ({ openHotel, hotel }) => (
    <div
        className="landing__grid-item animate-fadeIn"
        onClick={() => openHotel(hotel._id)}
    >
        <img
            src={hotel.images[0]}
            alt={hotel.title}
            className="landing__grid-item-image"
        />
        <div className="landing__grid-item-content">
            <div className="flex justify-between items-start">
                <h3 className="landing__grid-item-title">{hotel.title}</h3>
                <StarRating value={hotel.rating} />
            </div>
            <div className="landing__grid-item-price">
                ₹ {formatAmount(hotel.price)}
            </div>
            <button className="hotel-view-button">View Details</button>
        </div>
    </div>
);

export default HotelCard;
