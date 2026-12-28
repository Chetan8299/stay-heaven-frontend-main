import { Link } from "react-router-dom";
import { formatAmount } from "@/shared/lib/format";

const PriceCard = ({ hotel, isLoggedIn, handleBookClick }) => {
    const isOpen = hotel.approvalStatus === "approved" && !hotel.deleted;

    return (
        <aside className="sh-price-card" aria-label="Booking">
            <p className="sh-price">
                ₹{formatAmount(hotel.price)}
                <small>a night for each room</small>
            </p>
            <p>
                Each room sleeps {hotel.maxGuests}. Add your guests and we work out how
                many rooms you need.
            </p>
            {!isOpen && <p className="sh-closed">Not taking bookings right now</p>}
            {isOpen && isLoggedIn && (
                <button type="button" className="sh-btn" onClick={handleBookClick}>
                    Reserve
                </button>
            )}
            {isOpen && !isLoggedIn && (
                <Link to="/login" className="sh-btn">
                    Log in to reserve
                </Link>
            )}
        </aside>
    );
};

export default PriceCard;
