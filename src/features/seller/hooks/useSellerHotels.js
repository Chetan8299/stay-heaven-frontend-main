import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import filterHotels from "@/features/hotels/lib/filterHotels";
import {
    removeHotel,
    setHotels,
    updateHotel,
} from "@/features/seller/state/sellerSlice";
import { getCurrentUser } from "@/features/auth/services/authService";
import {
    requestHotelDeletion,
    undoHotelDeletion,
} from "@/features/hotels/services/hotelService";
import useAction from "@/shared/hooks/useAction";
import useLoad from "@/shared/hooks/useLoad";
import useSocketEvent from "@/shared/hooks/useSocketEvent";
import useTableFilters from "@/shared/hooks/useTableFilters";

const addRevenue = (hotels, orders) =>
    hotels.map((hotel) => ({
        ...hotel,
        revenue: orders
            .filter((order) => order.hotel._id === hotel._id)
            .reduce((sum, order) => sum + order.amount, 0),
    }));

export default function useSellerHotels() {
    const hotels = useSelector((state) => state.seller.hotels);
    const [hotelToEdit, setHotelToEdit] = useState(null);
    const [deleteId, setDeleteId] = useState(null);
    const filters = useTableFilters();
    const dispatch = useDispatch();
    const run = useAction();

    const { isLoading } = useLoad(async () => {
        const user = await getCurrentUser();
        dispatch(setHotels(addRevenue(user.myCreatedPlaces, user.receivedOrders)));
    });

    useSocketEvent("hotel_is_approved", ({ hotel }) => dispatch(updateHotel(hotel)));
    useSocketEvent("hotel_delete_req_sent", ({ hotel }) =>
        dispatch(updateHotel(hotel)),
    );
    useSocketEvent("delete_request_undone", ({ hotel }) =>
        dispatch(updateHotel(hotel)),
    );
    useSocketEvent("hotel_is_edited", (hotel) => dispatch(updateHotel(hotel)));
    useSocketEvent("hotel_deleted", (id) => dispatch(removeHotel(id)));

    const requestDelete = async (e) => {
        e.preventDefault();
        const reason = new FormData(e.target).get("reason");
        const sent = await run(
            () => requestHotelDeletion(deleteId, reason),
            "Hotel Delete Request Submitted Successfully",
        );
        if (sent) setDeleteId(null);
    };

    return {
        isLoading,
        filters,
        hotels: filterHotels(hotels, filters),
        hotelToEdit,
        setHotelToEdit,
        deleteId,
        setDeleteId,
        requestDelete,
        undoDelete: (id) =>
            run(
                () => undoHotelDeletion(id),
                "Hotel Deleted Request Undone Successfully",
            ),
    };
}
