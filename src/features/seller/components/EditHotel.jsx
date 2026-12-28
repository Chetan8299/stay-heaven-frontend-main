import { Link } from "react-router-dom";
import useEditHotel from "@/features/seller/hooks/useEditHotel";
import HotelForm from "./HotelForm";

const EditHotel = ({ hotel, onClose }) => {
    const form = useEditHotel(hotel, onClose);

    return (
        <HotelForm
            form={form}
            onClose={onClose}
            priceLabel="Price: (in INR)"
            imagesLabel={
                <>
                    <img src="/Attach.svg" alt="" />
                    Attach
                </>
            }
            pdfLabel="Update Hotel Document"
            submitLabel="Edit"
        >
            <Link target="_blank" to={`${hotel.pdf}`}>
                <button className="px-3 py-1 bg-zinc-200 rounded-md hover:bg-zinc-300 transition-colors">
                    Preview Hotel Document
                </button>
            </Link>
        </HotelForm>
    );
};

export default EditHotel;
