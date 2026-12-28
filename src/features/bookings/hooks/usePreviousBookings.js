import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    addBooking,
    replaceBooking,
    setBookings,
} from "@/features/bookings/state/bookingsSlice";
import useLiveEvent from "@/shared/hooks/useLiveEvent";

export default function usePreviousBookings() {
    const { isLoggedIn, userData: user } = useSelector((state) => state.user);
    const bookings = useSelector((state) => state.bookings.bookings);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(setBookings(user.previousBookings ?? []));
    }, [dispatch, user.previousBookings]);

    // Hotel owners and admins also receive these events, so keep only orders
    // this user made.
    useLiveEvent("order_is_created", ({ order }) => {
        if (order.customer === user._id) dispatch(addBooking(order));
    });
    useLiveEvent("order_is_accepted_or_rejected", (order) =>
        dispatch(replaceBooking(order)),
    );

    return {
        isLoggedIn,
        bookings: [...bookings].reverse(), // newest first
    };
}
