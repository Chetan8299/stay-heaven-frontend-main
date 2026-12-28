import HotelForm from "@/features/seller/components/HotelForm";
import useEditHotel from "@/features/seller/hooks/useEditHotel";
import Dialog from "@/shared/components/Dialog";
import DocumentLink from "@/shared/components/DocumentLink";

const EditHotel = ({ hotel, onClose }) => {
    const form = useEditHotel(hotel, onClose);

    return (
        <Dialog title={`Edit ${hotel.title}`} onClose={onClose}>
            <HotelForm
                form={form}
                pdfLabel="Replace document"
                submitLabel="Save changes"
            >
                <p>
                    <DocumentLink url={hotel.pdf}>current document</DocumentLink>
                </p>
            </HotelForm>
        </Dialog>
    );
};

export default EditHotel;
