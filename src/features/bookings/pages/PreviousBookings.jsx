import usePreviousBookings from "@/features/bookings/hooks/usePreviousBookings";
import BookingDetailsModal from "@/features/bookings/components/BookingDetailsModal";
import BookingListItem from "@/features/bookings/components/BookingListItem";
import {
    Container,
    ScrollableContainer,
    Title,
} from "@/features/bookings/components/PreviousBookings.styles";

const PreviousBookings = () => {
    const { bookings, openBooking, selectedBooking, closeBooking, openHotel } =
        usePreviousBookings();

    return (
        <Container>
            <Title style={{ marginTop: "3em" }}>Previous Bookings</Title>
            <ScrollableContainer>
                {bookings.map((booking) => (
                    <BookingListItem
                        key={booking._id}
                        booking={booking}
                        onOpen={openBooking}
                    />
                ))}
            </ScrollableContainer>
            {selectedBooking && (
                <BookingDetailsModal
                    booking={selectedBooking}
                    onClose={closeBooking}
                    onOpenHotel={openHotel}
                />
            )}
        </Container>
    );
};

export default PreviousBookings;
