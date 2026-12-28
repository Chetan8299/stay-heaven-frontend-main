import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import useBookingForm from "@/features/bookings/hooks/useBookingForm";
import { setHotel } from "@/features/hotels/state/hotelsSlice";
import { getHotel } from "@/features/hotels/services/hotelService";
import useLoad from "@/shared/hooks/useLoad";
import useReviews from "./useReviews";

export default function useHotelDetails() {
    const { id } = useParams();
    const hotel = useSelector((state) => state.hotels.hotel);
    const booking = useBookingForm(hotel);
    const reviews = useReviews();
    const dispatch = useDispatch();

    const { isLoading } = useLoad(async () => {
        dispatch(setHotel({})); // Don't show the previous hotel if this fails.
        dispatch(setHotel(await getHotel(id)));
    });

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return {
        ...booking,
        ...reviews,
        isLoading,
        hotel,
        handleShare: async () => {
            try {
                await navigator.share({
                    title: "Horizon Tower - Stunning Four Bedroom",
                    text: "Check out this property!",
                    url: window.location.href,
                });
            } catch (error) {
                console.error("Error sharing:", error);
            }
        },
        openMap: () => {
            const destination = encodeURIComponent(hotel.address);
            window.open(
                `https://www.google.com/maps/dir/?api=1&destination=${destination}`,
                "_blank",
            );
        },
    };
}
