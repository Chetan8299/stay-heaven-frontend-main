import { Link } from "react-router-dom";
import { bookingStatus } from "@/features/bookings/lib/bookingStatus";
import StayPhoto from "@/features/hotels/components/StayPhoto";
import StatusTag from "@/shared/components/StatusTag";
import { formatAmount, formatDay } from "@/shared/lib/format";
import { plural } from "@/shared/lib/plural";

const BookingTicket = ({ booking, index }) => {
    const { hotel, guests, approvalStatus } = booking;

    return (
        <article className="sh-ticket">
            <StayPhoto src={hotel.images?.[0]} index={index} />
            <div className="sh-ticket-main">
                <StatusTag
                    status={approvalStatus}
                    label={bookingStatus[approvalStatus]}
                />
                <h2>{hotel.title}</h2>
                <p className="sh-lead">
                    {formatDay(booking.checkin)} to {formatDay(booking.checkout)}
                </p>
                <p>
                    {plural(booking.rooms, "room")} for{" "}
                    {guests
                        .map(({ firstName, lastName }) => `${firstName} ${lastName}`)
                        .join(", ")}
                </p>
            </div>
            <div className="sh-ticket-stub">
                <p className="sh-price">
                    ₹{formatAmount(booking.amount)}
                    <small>Booked {formatDay(booking.createdAt)}</small>
                </p>
                <Link
                    to={`/hotel/${hotel._id}`}
                    className="sh-btn"
                    aria-label={`View ${hotel.title}`}
                >
                    View stay
                </Link>
            </div>
        </article>
    );
};

export default BookingTicket;
