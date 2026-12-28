import { useState } from "react";
import { useDispatch } from "react-redux";
import { removeHotel, updateHotel } from "@/features/admin/state/adminSlice";
import {
    deleteHotel,
    undoHotelDeletion,
} from "@/features/hotels/services/hotelService";
import useAction from "@/shared/hooks/useAction";
import useAdminHotelList from "./useAdminHotelList";

export default function useHotelDeleteRequests() {
    const { isLoading, hotels } = useAdminHotelList();
    const [reason, setReason] = useState(null);
    const dispatch = useDispatch();
    const run = useAction();

    const approveDelete = async (id) => {
        const deleted = await run(
            () => deleteHotel(id),
            "Hotel Deleted Request Approved Successfully",
        );
        if (deleted) dispatch(removeHotel(id));
    };

    const rejectDelete = async (id) => {
        const undone = await run(
            () => undoHotelDeletion(id),
            "Hotel Delete Request Rejected Successfully",
        );
        if (undone) {
            dispatch(
                updateHotel({ id, changes: { deleted: false, deleteReason: "" } }),
            );
        }
    };

    return {
        isLoading,
        hotels: hotels.filter((hotel) => hotel.deleteReason),
        reason,
        setReason,
        approveDelete,
        rejectDelete,
    };
}
