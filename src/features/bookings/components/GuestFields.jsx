import {
    FormItem,
    GuestDetails,
    RemoveGuestButton,
} from "@/features/hotels/components/HotelDetails.styles";

const GuestFields = ({ guest, index, canRemove, onChange, onRemove }) => (
    <GuestDetails>
        <FormItem>
            <label>Guest {index + 1} First Name</label>
            <input
                type="text"
                value={guest.firstName ?? ""}
                onChange={(e) => onChange(index, "firstName", e.target.value)}
                minLength="1"
                placeholder="Enter first name"
            />
        </FormItem>
        <FormItem>
            <label>Guest {index + 1} Last Name</label>
            <input
                type="text"
                value={guest.lastName ?? ""}
                onChange={(e) => onChange(index, "lastName", e.target.value)}
                minLength="1"
                placeholder="Enter last name"
            />
        </FormItem>
        <FormItem>
            <label>Guest {index + 1} Phone Number</label>
            <input
                type="tel"
                value={guest.phoneNumber ?? ""}
                maxLength="10"
                onChange={(e) => onChange(index, "phoneNumber", e.target.value)}
                placeholder="Enter phone number"
            />
        </FormItem>
        {canRemove && (
            <RemoveGuestButton type="button" onClick={() => onRemove(index)}>
                Remove Guest
            </RemoveGuestButton>
        )}
    </GuestDetails>
);

export default GuestFields;
