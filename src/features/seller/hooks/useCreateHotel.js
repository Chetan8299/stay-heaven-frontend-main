import { useState } from "react";
import { createHotel } from "@/features/hotels/services/hotelService";

export default function useCreateHotel() {
    const [isFormOpen, setIsFormOpen] = useState(false);

    return {
        isFormOpen,
        openForm: () => setIsFormOpen(true),
        closeForm: () => setIsFormOpen(false),
        createHotel,
    };
}
