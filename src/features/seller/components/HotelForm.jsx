import FacilitySwitches from "@/features/hotels/components/FacilitySwitches";
import HotelImages from "@/features/seller/components/HotelImages";
import FileField from "@/shared/components/FileField";
import TextField from "@/shared/components/TextField";
import "./HotelForm.css";

/** The fields for adding and editing a hotel. form comes from useHotelForm. */
const HotelForm = ({ form, pdfLabel, submitLabel, children }) => {
    const field = (name) => ({
        id: `hotel-${name}`,
        name,
        required: true,
        value: form.details[name],
        onChange: form.handleDetailChange,
    });

    return (
        <form className="sh-hotel-form" onSubmit={form.handleSubmit}>
            <HotelImages {...form} />
            <TextField label="Hotel name" {...field("title")} />
            <div className="sh-field">
                <label htmlFor="hotel-description">Description</label>
                <textarea rows={4} {...field("description")} />
            </div>
            <div className="sh-hotel-pairs">
                <TextField
                    label="Price per night (₹)"
                    type="number"
                    min={1}
                    {...field("price")}
                >
                    <span className="sh-hint">We keep 5% of each booking.</span>
                </TextField>
                <TextField
                    label="Guests per room"
                    type="number"
                    min={1}
                    {...field("maxGuests")}
                />
            </div>
            <TextField label="Address" {...field("address")} />
            <div className="sh-hotel-pairs">
                <TextField label="City" {...field("city")} />
                <TextField label="State" {...field("state")} />
                <TextField label="PIN code" inputMode="numeric" {...field("pinCode")} />
            </div>
            <fieldset>
                <legend>What&apos;s in the hotel</legend>
                <FacilitySwitches
                    isOn={(name) => form.details.facilities.includes(name)}
                    onToggle={form.toggleFacility}
                />
            </fieldset>
            <FileField label={pdfLabel} file={form.pdfFile} onChange={form.attachPdf} />
            {children}
            {form.pdfError && (
                <p className="sh-problem" role="alert">
                    {form.pdfError}
                </p>
            )}
            <button className="sh-btn" disabled={form.isSubmitting}>
                {form.isSubmitting ? "Saving..." : submitLabel}
            </button>
        </form>
    );
};

export default HotelForm;
