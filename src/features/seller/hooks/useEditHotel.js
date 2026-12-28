import { editHotel } from "@/features/hotels/services/hotelService";
import useHotelForm from "./useHotelForm";

export default function useEditHotel(hotel, onClose) {
    return useHotelForm({
        hotel,
        onSave: (edited) =>
            editHotel({
                ...edited,
                newPdf: edited.pdf !== hotel.pdf,
                old: hotel.pdf,
                deletedImages: hotel.images.filter(
                    (image) => !edited.images.includes(image),
                ),
            }),
        onSaved: onClose,
        successMessage: "Hotel Edited Successfully",
    });
}
