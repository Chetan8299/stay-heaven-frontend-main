import {
    BookingCard,
    Description,
    Image,
} from "@/features/bookings/components/PreviousBookings.styles";
import { formatDashedDate, formatDateTime } from "@/shared/lib/format";

const BookingListItem = ({ booking, onOpen }) => (
    <BookingCard onClick={() => onOpen(booking)}>
        <Image src={booking.hotel.images[0]} alt="Booking" />
        <Description>
            <p>{booking.description}</p>
            <p>Guests: {booking.guests.length}</p>
            <p>
                Date: {formatDashedDate(booking.checkin)} to{" "}
                {formatDashedDate(booking.checkout)}{" "}
            </p>
            <p>Price: ₹{booking.amount}</p>
            <p>Ordered at: {formatDateTime(booking.createdAt)}</p>
            <p>Status: {booking.approvalStatus}</p>
        </Description>
    </BookingCard>
);

export default BookingListItem;
