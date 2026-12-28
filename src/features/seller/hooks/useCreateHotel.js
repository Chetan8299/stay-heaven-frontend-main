import { useNavigate } from "react-router-dom";
import { createHotel } from "@/features/hotels/services/hotelService";
import useHotelForm from "./useHotelForm";

export default function useCreateHotel() {
    const navigate = useNavigate();

    return useHotelForm({
        onSave: createHotel,
        onSaved: () => navigate("/seller/hotels"),
        successMessage: "Hotel added",
    });
}
