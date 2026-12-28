import useHotelForm from "@/features/seller/hooks/useHotelForm";
import HotelForm from "./HotelForm";

const CreateHotelForm = ({ onSave, onClose }) => {
    const form = useHotelForm({
        onSave,
        onSaved: onClose,
        successMessage: "Hotel Created Successfully",
    });

    return (
        <HotelForm
            form={form}
            onClose={onClose}
            priceLabel={
                <>
                    Price: (in INR) (
                    <span className="text-red-500">5% will be deducted</span>)
                </>
            }
            imagesLabel="Attach Images"
            pdfLabel="Attach Hotel Documents PDF"
            submitLabel="Submit"
        />
    );
};

export default CreateHotelForm;
