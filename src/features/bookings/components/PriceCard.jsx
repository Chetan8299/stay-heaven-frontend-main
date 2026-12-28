import BookingDialog from "@/features/bookings/components/BookingDialog";
import {
    DiscountedPrice,
    PriceSection,
} from "@/features/hotels/components/HotelDetails.styles";
import { formatAmount } from "@/shared/lib/format";

const PriceCard = ({
    hotel,
    showPopup,
    guestNames,
    checkInDate,
    checkOutDate,
    rooms,
    amount,
    handleBookClick,
    handlePopupClose,
    handleGuestNameChange,
    handleRemoveGuest,
    handleAddGuest,
    setCheckInDate,
    setCheckOutDate,
    handlePay,
}) => (
    <PriceSection>
        <p>
            <DiscountedPrice>₹ {formatAmount(hotel.price)}</DiscountedPrice> per night
        </p>

        <p>Max guest per room : {hotel.maxGuests}</p>
        <button onClick={handleBookClick}>Reserve</button>
        {showPopup && (
            <BookingDialog
                guestNames={guestNames}
                checkInDate={checkInDate}
                checkOutDate={checkOutDate}
                rooms={rooms}
                amount={amount}
                handlePopupClose={handlePopupClose}
                handleGuestNameChange={handleGuestNameChange}
                handleRemoveGuest={handleRemoveGuest}
                handleAddGuest={handleAddGuest}
                setCheckInDate={setCheckInDate}
                setCheckOutDate={setCheckOutDate}
                handlePay={handlePay}
            />
        )}
    </PriceSection>
);

export default PriceCard;
