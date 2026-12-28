import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { X } from "lucide-react";
import GuestFields from "@/features/bookings/components/GuestFields";
import useOverlayKeys from "@/shared/hooks/useOverlayKeys";
import { formatAmount } from "@/shared/lib/format";
import { plural } from "@/shared/lib/plural";
import "./BookingDialog.css";

const BookingDialog = ({
    hotel,
    guestNames,
    checkInDate,
    checkOutDate,
    rooms,
    days,
    amount,
    handlePopupClose,
    handleGuestNameChange,
    handleRemoveGuest,
    handleAddGuest,
    setCheckInDate,
    setCheckOutDate,
    handlePay,
}) => {
    const closeRef = useOverlayKeys(true, handlePopupClose);
    const picker = {
        dateFormat: "d MMM yyyy",
        placeholderText: "Pick a date",
        autoComplete: "off",
        popperProps: { strategy: "fixed" }, // or the dialog's edge would cut it off
    };

    return (
        <div className="sh-overlay" data-overlay data-lenis-prevent>
            <div
                className="sh-dialog"
                role="dialog"
                aria-modal="true"
                aria-labelledby="booking-title"
            >
                <header>
                    <h2 id="booking-title">Book {hotel.title}</h2>
                    <button
                        type="button"
                        ref={closeRef}
                        className="sh-icon-btn"
                        aria-label="Close booking"
                        onClick={handlePopupClose}
                    >
                        <X strokeWidth={3} />
                    </button>
                </header>
                <form onSubmit={handlePay} noValidate>
                    <div className="sh-dates">
                        <div className="sh-field">
                            <label htmlFor="check-in">Check-in</label>
                            <DatePicker
                                id="check-in"
                                selected={checkInDate}
                                onChange={setCheckInDate}
                                minDate={new Date()}
                                {...picker}
                            />
                        </div>
                        <div className="sh-field">
                            <label htmlFor="check-out">Check-out</label>
                            <DatePicker
                                id="check-out"
                                selected={checkOutDate}
                                onChange={setCheckOutDate}
                                minDate={checkInDate || new Date()}
                                {...picker}
                            />
                        </div>
                    </div>
                    {guestNames.map((guest, index) => (
                        <GuestFields
                            key={index}
                            guest={guest}
                            index={index}
                            canRemove={guestNames.length > 1}
                            onChange={handleGuestNameChange}
                            onRemove={handleRemoveGuest}
                        />
                    ))}
                    <button
                        type="button"
                        className="sh-btn sh-btn-white"
                        onClick={handleAddGuest}
                    >
                        Add a guest
                    </button>
                    <div className="sh-total">
                        <p aria-live="polite">
                            <span className="sh-price">₹{formatAmount(amount)}</span>
                            <span>
                                {days
                                    ? `${plural(rooms, "room")}, ${plural(days, "night")}`
                                    : `${plural(rooms, "room")}. Pick your dates to see the total.`}
                            </span>
                        </p>
                        <button className="sh-btn">Pay with Razorpay</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default BookingDialog;
