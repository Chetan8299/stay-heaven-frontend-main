import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    MAX_PRICE,
    resetFilters,
    setPriceRange,
    setResults,
    setSortOption,
    setTerm,
    toggleFeature,
} from "@/features/hotels/state/searchSlice";
import { searchHotels } from "@/features/hotels/services/hotelService";
import useAction from "@/shared/hooks/useAction";
import usePagination from "@/shared/hooks/usePagination";
import { plural } from "@/shared/lib/plural";

const STAYS_PER_PAGE = 15;
const FILTER_DELAY_MS = 300; // one search for a drag of the price slider

/** Builds the search query. Sort options look like "p:LowToHigh". */
function buildQuery({ features, sortOption, priceRange }, term) {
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
    if (priceRange[1] < MAX_PRICE) query.set("max_price", priceRange[1]);
    return query.toString();
}

/** Searches when a filter changes. The typed term waits for searchFor. */
export default function useSearch() {
    const search = useSelector((state) => state.search);
    const [request, setRequest] = useState({ term: search.term, attempt: 1 });
    const [answered, setAnswered] = useState(null);
    const [filtersOpen, setFiltersOpen] = useState(false);
    const dispatch = useDispatch();
    const run = useAction();

    // Hotels waiting to be deleted no longer take bookings.
    const stays = search.results.filter(({ deleted }) => !deleted);
    const { currentPage, setCurrentPage, totalPages, currentItems } = usePagination(
        stays,
        STAYS_PER_PAGE,
    );

    const query = buildQuery(search, request.term);
    const requestKey = `${request.attempt} ${query}`;
    const isFirst = answered === null;

    useEffect(() => {
        let isLatest = true;
        const load = async () => {
            const succeeded = await run(async () => {
                const hotels = await searchHotels(query);
                if (isLatest) dispatch(setResults(hotels));
            });
            if (!isLatest) return;
            setAnswered({ requestKey, term: request.term, failed: !succeeded });
            setCurrentPage(1);
        };
        const timer = setTimeout(load, isFirst ? 0 : FILTER_DELAY_MS);
        return () => {
            isLatest = false;
            clearTimeout(timer);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [requestKey]);

    const searchFor = (term) =>
        setRequest(({ attempt }) => ({ term, attempt: attempt + 1 }));
    const wanted = Object.keys(search.features).filter((name) => search.features[name]);
    const [minPrice, maxPrice] = search.priceRange;

    return {
        isFirst,
        isLoading: answered?.requestKey !== requestKey,
        failed: Boolean(answered?.failed),
        retry: () => searchFor(request.term),

        term: search.term,
        setTerm: (term) => dispatch(setTerm(term)),
        searchFor,

        filterProps: {
            isWanted: (name) => wanted.includes(name),
            toggleFacility: (name) => dispatch(toggleFeature(name)),
            priceRange: search.priceRange,
            setPriceRange: (range) => dispatch(setPriceRange(range)),
        },
        filtersOpen,
        toggleFilters: () => setFiltersOpen((open) => !open),
        filterCount: wanted.length + (minPrice > 0 || maxPrice < MAX_PRICE ? 1 : 0),
        clearAll: () => {
            dispatch(resetFilters());
            searchFor("");
        },
        sortOption: search.sortOption ?? "",
        setSortOption: (option) => dispatch(setSortOption(option || null)),

        stays: currentItems,
        resultText: answered?.term
            ? `${plural(stays.length, "stay")} for “${answered.term}”`
            : plural(stays.length, "stay"),
        currentPage,
        totalPages,
        setCurrentPage,
    };
}
