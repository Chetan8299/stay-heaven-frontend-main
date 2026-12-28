import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import {
    removeHotel,
    saveHotel,
    setHotels,
    updateHotel,
} from "@/features/admin/state/adminSlice";
import { getHotels, setHotelApproval } from "@/features/admin/services/adminService";
import useAction from "@/shared/hooks/useAction";
import useLoad from "@/shared/hooks/useLoad";
import useLiveEvent from "@/shared/hooks/useLiveEvent";

/** The hotels behind all three admin hotel pages, kept up to date. */
export default function useAdminHotelList() {
    const hotels = useSelector((state) => state.admin.hotels);
    const dispatch = useDispatch();
    const run = useAction();

    const { isLoading } = useLoad(async () => {
        dispatch(setHotels(await getHotels()));
    });

    useLiveEvent("hotel_is_created", ({ hotel }) => dispatch(saveHotel(hotel)));
    useLiveEvent("hotel_is_edited", (hotel) => dispatch(saveHotel(hotel)));
    useLiveEvent("hotel_is_approved", ({ hotel }) => dispatch(saveHotel(hotel)));
    useLiveEvent("hotel_delete_req_sent", ({ hotel }) => dispatch(saveHotel(hotel)));
    useLiveEvent("delete_request_undone", ({ hotel }) => dispatch(saveHotel(hotel)));
    useLiveEvent("hotel_deleted", (id) => dispatch(removeHotel(id)));

    const approveHotel = async (id, approvalStatus) => {
        const saved = await run(() => setHotelApproval(id, approvalStatus));
        if (!saved) return;
        dispatch(updateHotel({ id, changes: { approvalStatus } }));
        if (approvalStatus === "approved") toast.success("Hotel Approved Successfully");
        else toast.error("Hotel Rejected Successfully");
    };

    return { isLoading, hotels, approveHotel };
}
