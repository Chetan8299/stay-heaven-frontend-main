import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
    addBooking,
    replaceBooking,
    setBookings,
} from "@/features/bookings/state/bookingsSlice";
import useSocketEvent from "@/shared/hooks/useSocketEvent";

export default function usePreviousBookings() {
    const user = useSelector((state) => state.user.userData);
    const bookings = useSelector((state) => state.bookings.bookings);
    const [selectedBooking, setSelectedBooking] = useState(null);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(setBookings(user.previousBookings ?? []));
    }, [dispatch, user.previousBookings]);

    // Hotel owners and admins also receive these events, so keep only orders
    // this user made.
    useSocketEvent("order_is_created", ({ order }) => {
        if (order.customer === user._id) dispatch(addBooking(order));
    });
    useSocketEvent("order_is_accepted_or_rejected", (order) =>
        dispatch(replaceBooking(order)),
    );

    return {
        bookings: [...bookings].reverse(), // newest first
        selectedBooking,
        openBooking: setSelectedBooking,
        closeBooking: () => setSelectedBooking(null),
        openHotel: (id) => navigate(`/hotel/${id}`),
    };
}
