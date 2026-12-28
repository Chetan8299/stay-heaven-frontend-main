import { IoMdClose } from "react-icons/io";
import FacilityCheckboxes from "@/features/hotels/components/FacilityCheckboxes";
import {
    CheckboxContainer,
    CheckboxLabel,
    CloseButton,
    HiddenCheckbox,
    Input,
    Label,
    Popup,
    PopupOverlay,
    ScrollablePopupContent,
    SubmitButton,
} from "./HotelForm.styles";

const PICK_BUTTON = "flex border-green-500 border-2 w-fit px-2 py-1 rounded-md gap-2";

/** Fields shared by creating and editing a hotel. form comes from useHotelForm. */
const HotelForm = ({
    form,
    onClose,
    priceLabel,
    imagesLabel,
    pdfLabel,
    submitLabel,
    children,
}) => {
    const field = (name, label, type = "text") => (
        <>
            <Label>{label}</Label>
            <Input
                type={type}
                name={name}
                value={form.details[name]}
                onChange={form.handleDetailChange}
            />
        </>
    );

    return (
        <PopupOverlay>
            <Popup>
                <CloseButton onClick={onClose}>✖</CloseButton>
                <ScrollablePopupContent>
                    <input
                        className="hidden"
                        ref={form.imageInputRef}
                        onChange={form.addImages}
                        type="file"
                        accept="image/*"
                        multiple
                    />
                    {form.images.length > 0 && (
                        <div className="flex gap-2 ">
                            {form.images.map(({ url }, index) => (
                                <div key={url} className="relative">
                                    <img
                                        src={url}
                                        alt={`Preview ${index}`}
                                        className="h-[100px] w-[100px] rounded-md relative"
                                    />
                                    <button
                                        onClick={() => form.removeImage(index)}
                                        className="absolute -top-2 -right-2 bg-green-500/60 text-white rounded-full   p-1"
                                    >
                                        <IoMdClose />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                    <button
                        style={{ opacity: form.canAddImages ? "1" : "0.2" }}
                        onClick={form.chooseImages}
                        className={PICK_BUTTON}
                    >
                        {imagesLabel}
                    </button>
                    {field("title", "Hotel Title")}
                    {field("description", "Description")}
                    {field("maxGuests", "Max Guests Per Room", "number")}
                    {field("price", priceLabel, "number")}
                    {field("address", "Address")}
                    {field("city", "City")}
                    {field("state", "State")}
                    {field("pinCode", "Pin Code")}
                    <FacilityCheckboxes
                        styles={{ CheckboxContainer, CheckboxLabel, HiddenCheckbox }}
                        isChecked={(name) => form.details.facilities.includes(name)}
                        onChange={(e) => form.toggleFacility(e.target.name)}
                        iconSize={28}
                    />
                    <input
                        className="hidden"
                        ref={form.pdfInputRef}
                        onChange={form.attachPdf}
                        type="file"
                        accept="application/pdf"
                    />
                    <button onClick={form.choosePdf} className={PICK_BUTTON}>
                        {pdfLabel}
                    </button>
                    {form.pdfError && <p className="text-red-500">{form.pdfError}</p>}
                    {form.pdfFile && (
                        <p className="text-green-500">PDF: {form.pdfFile.name}</p>
                    )}
                    {children}
                    <SubmitButton
                        onClick={form.handleSubmit}
                        disabled={form.isSubmitting}
                    >
                        {submitLabel}
                    </SubmitButton>
                </ScrollablePopupContent>
            </Popup>
        </PopupOverlay>
    );
};

export default HotelForm;
