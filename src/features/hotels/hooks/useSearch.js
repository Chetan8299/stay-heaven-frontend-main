import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
    resetFilters,
    setFeature,
    setPriceRange,
    setResults,
    setSortOption,
    setTerm,
} from "@/features/hotels/state/searchSlice";
import { searchHotels } from "@/features/hotels/services/hotelService";
import useLoad from "@/shared/hooks/useLoad";
import usePagination from "@/shared/hooks/usePagination";

/** Builds the search query. Sort options look like "p:LowToHigh". */
function buildQuery({ term, features, sortOption, priceRange }) {
    const query = new URLSearchParams();
    for (const [name, wanted] of Object.entries(features)) {
        if (wanted) query.set(name, "true");
    }
    query.set("searchterm", term);
    if (sortOption) {
        const [field, direction] = sortOption.split(":");
        query.set("sort", field === "p" ? "price" : "rating");
        query.set("order", direction === "HighToLow" ? "desc" : "asc");
    }
    query.set("min_price", priceRange[0]);
    query.set("max_price", priceRange[1]);
    return query;
}

export default function useSearch() {
    const search = useSelector((state) => state.search);
    const [filterOpen, setFilterOpen] = useState(false);
    const { currentPage, setCurrentPage, totalPages, currentItems } = usePagination(
        search.results,
        16,
    );
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { isLoading, reload } = useLoad(async () => {
        dispatch(setResults(await searchHotels(buildQuery(search))));
    });

    return {
        isLoading,
        search: search.term,
        setSearch: (term) => dispatch(setTerm(term)),
        filterOpen,
        toggleFilter: () => setFilterOpen((open) => !open),
        priceRange: search.priceRange,
        setPriceRange: (range) => dispatch(setPriceRange(range)),
        features: search.features,
        handleFeatureChange: ({ target: { name, checked } }) =>
            dispatch(setFeature({ name, checked })),
        sortOption: search.sortOption,
        setSortOption: (option) => dispatch(setSortOption(option)),
        filterHandler: () => {
            setFilterOpen(false);
            setCurrentPage(1);
            reload();
        },
        resetHandler: () => dispatch(resetFilters()),
        currentHotels: currentItems,
        openHotel: (id) => navigate(`/hotel/${id}`),
        currentPage,
        totalPages,
        handlePageChange: (page) => {
            setCurrentPage(page);
            document
                .querySelector(".results-grid")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
        },
    };
}
