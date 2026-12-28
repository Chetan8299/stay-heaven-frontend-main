import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
    applyApproval,
    removeHotel,
    setHotels,
} from "@/features/hotels/state/hotelsSlice";
import { startSearch } from "@/features/hotels/state/searchSlice";
import { getHotels } from "@/features/hotels/services/hotelService";
import useLoad from "@/shared/hooks/useLoad";
import usePagination from "@/shared/hooks/usePagination";
import useSocketEvent from "@/shared/hooks/useSocketEvent";

export default function useHome() {
    const hotels = useSelector((state) => state.hotels.hotels);
    const [searchTerm, setSearchTerm] = useState("");
    const [showAllCities, setShowAllCities] = useState(false);
    const { currentPage, setCurrentPage, totalPages, currentItems } = usePagination(
        hotels,
        12,
    );
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { isLoading } = useLoad(async () => {
        dispatch(setHotels(await getHotels()));
    });

    useSocketEvent("hotel_is_approved", ({ hotel }) => dispatch(applyApproval(hotel)));
    useSocketEvent("hotel_deleted", (id) => dispatch(removeHotel(id)));

    return {
        isLoading,
        searchTerm,
        setSearchTerm,
        searchFor: (term) => {
            dispatch(startSearch(term));
            navigate("/search");
        },
        showAllCities,
        toggleShowAllCities: () => setShowAllCities((show) => !show),
        currentHotels: currentItems,
        openHotel: (id) => navigate(`/hotel/${id}`),
        currentPage,
        totalPages,
        handlePageChange: (page) => {
            setCurrentPage(page);
            const grid = document.querySelector(".landing__grid-container");
            window.scrollTo({ top: grid.offsetTop - 100, behavior: "smooth" });
        },
    };
}
