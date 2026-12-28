import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import GuestFields from "@/features/bookings/components/GuestFields";
import {
    AddGuestButton,
    CloseButton,
    DatePickerWrapper,
    Form,
    FormItem,
    PayButton,
    PopupContent,
    PopupHeader,
    PopupOverlay,
    SummaryItem,
    SummarySection,
} from "@/features/hotels/components/HotelDetails.styles";
import { formatPrice } from "@/shared/lib/format";

const BookingDialog = ({
    guestNames,
    checkInDate,
    checkOutDate,
    rooms,
    amount,
    handlePopupClose,
    handleGuestNameChange,
    handleRemoveGuest,
    handleAddGuest,
    setCheckInDate,
    setCheckOutDate,
    handlePay,
}) => (
    <PopupOverlay onClick={handlePopupClose}>
        <PopupContent onClick={(e) => e.stopPropagation()} style={{ zIndex: "100" }}>
            <PopupHeader>
                <h2>Booking Details</h2>
                <CloseButton
                    style={{
                        backgroundColor: "white",
                        color: "black",
                        border: "none",
                        cursor: "pointer",
                        position: "relative",
                        marginTop: "-25px",
                        marginRight: "-10px",
                        fontSize: "40px",
                    }}
                    onClick={handlePopupClose}
                >
                    &times;
                </CloseButton>
            </PopupHeader>
            <Form>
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
                <AddGuestButton type="button" onClick={handleAddGuest}>
                    Add Guest
                </AddGuestButton>
                <DatePickerWrapper>
                    <FormItem>
                        <label>Check-In Date</label>
                        <DatePicker
                            selected={checkInDate}
                            onChange={setCheckInDate}
                            placeholderText="Check-In"
                            minDate={new Date()} // This disables all dates before today
                        />
                    </FormItem>
                    <FormItem>
                        <label>Check-Out Date</label>
                        <DatePicker
                            selected={checkOutDate}
                            onChange={setCheckOutDate}
                            placeholderText="Select check-out date"
                            minDate={checkInDate || new Date()} // This ensures check-out date can't be before check-in date
                        />
                    </FormItem>
                </DatePickerWrapper>
                <SummarySection>
                    <SummaryItem>
                        <label>Rooms</label>
                        <p>{rooms || 0}</p>
                    </SummaryItem>
                    <SummaryItem>
                        <label>Final Price</label>
                        <p>{formatPrice(amount || 0)}</p>
                    </SummaryItem>
                </SummarySection>
                <PayButton type="submit" onClick={handlePay}>
                    Proceed to Payment
                </PayButton>
            </Form>
        </PopupContent>
    </PopupOverlay>
);

export default BookingDialog;
