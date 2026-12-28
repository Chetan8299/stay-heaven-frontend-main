import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { askAssistant } from "@/features/chatbot/state/chatSlice";
import { getHotels } from "@/features/hotels/services/hotelService";
import {
    applyApproval,
    removeHotel,
    setHotels,
} from "@/features/hotels/state/hotelsSlice";
import { startSearch } from "@/features/hotels/state/searchSlice";
import { cityNames, pickStays, withFacilities } from "@/features/home/lib/pickStays";
import { plural } from "@/features/home/lib/plural";
import useLiveEvent from "@/shared/hooks/useLiveEvent";
import useLoad from "@/shared/hooks/useLoad";

const STAYS_SHOWN = 12;

export default function useHome() {
    const approved = useSelector((state) => state.hotels.hotels);
    // Hotels waiting to be deleted no longer take bookings.
    const hotels = approved.filter(({ deleted }) => !deleted);
    const { isLoggedIn, userData: user } = useSelector((state) => state.user);
    const [searchTerm, setSearchTerm] = useState("");
    const [wanted, setWanted] = useState([]);
    const [sort, setSort] = useState("rating");
    const [cityFilter, setCityFilter] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { isLoading } = useLoad(async () => {
        dispatch(setHotels(await getHotels()));
    });
    useLiveEvent("hotel_is_approved", ({ hotel }) => dispatch(applyApproval(hotel)));
    useLiveEvent("hotel_deleted", (id) => dispatch(removeHotel(id)));

    const search = (term, facilities = []) => {
        dispatch(startSearch({ term, facilities }));
        navigate("/search");
    };

    const matches = withFacilities(hotels, wanted).length;
    const total = plural(hotels.length, "stay");
    const matchText = wanted.length
        ? `${matches} of ${total} ${matches === 1 ? "has" : "have"} what you need`
        : `${total} to choose from`;

    return {
        isLoggedIn,
        hotels,
        searchTerm,
        setSearchTerm,
        search: (term) => search(term),

        wanted,
        toggleFacility: (name) =>
            setWanted((names) =>
                names.includes(name)
                    ? names.filter((n) => n !== name)
                    : [...names, name],
            ),
        matchText: isLoading ? "Counting the stays..." : matchText,

        staysProps: {
            isLoading,
            hasHotels: hotels.length > 0,
            stays: pickStays(hotels, {
                wanted,
                city: cityFilter,
                sort,
                limit: STAYS_SHOWN,
            }),
            hotelCities: cityNames(hotels),
            sort,
            setSort,
            cityFilter,
            setCityFilter,
            clearFilters: () => {
                setWanted([]);
                setCityFilter("");
            },
            seeAll: () => search(cityFilter, wanted),
        },

        exampleStay: pickStays(hotels, { wanted: [], sort: "rating", limit: 1 })[0],
        // The chat needs an account. It opens with the question once logged in.
        askConcierge: (question) => {
            dispatch(askAssistant(question));
            if (!isLoggedIn) navigate("/login");
        },

        hostButtonText: user.isCreator ? "Open seller dashboard" : "List your hotel",
        startHosting: () => {
            if (!isLoggedIn) navigate("/login");
            else navigate(user.isCreator ? "/seller/dashboard" : "/sellerForm");
        },
    };
}
