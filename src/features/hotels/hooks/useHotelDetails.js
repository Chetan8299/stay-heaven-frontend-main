import { useEffect, useState } from "react";
import toast from "react-hot-toast";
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
    const [openedPhoto, setOpenedPhoto] = useState(null);
    const dispatch = useDispatch();

    const { isLoading } = useLoad(async () => {
        dispatch(setHotel({})); // Don't show the previous hotel if this fails.
        dispatch(setHotel(await getHotel(id)));
    });

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return {
        booking,
        reviews,
        isLoading,
        hotel,
        openedPhoto,
        openPhoto: setOpenedPhoto,
        closePhoto: () => setOpenedPhoto(null),
        handleShare: async () => {
            const url = window.location.href;
            try {
                if (navigator.share) {
                    await navigator.share({ title: hotel.title, url });
                    return;
                }
                await navigator.clipboard.writeText(url);
                toast.success("Link copied");
            } catch (error) {
                // AbortError: the visitor closed the share window.
                if (error.name !== "AbortError") toast.error("Couldn't share the link");
            }
        },
        openMap: () => {
            const destination = encodeURIComponent(
                `${hotel.title}, ${hotel.address}, ${hotel.city} ${hotel.pinCode}`,
            );
            window.open(
                `https://www.google.com/maps/dir/?api=1&destination=${destination}`,
                "_blank",
            );
        },
    };
}
