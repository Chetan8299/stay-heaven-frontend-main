import { createSlice } from "@reduxjs/toolkit";

const NO_FILTERS = {
    term: "",
    priceRange: [0, 50000],
    sortOption: null,
    features: {
        wifi: false,
        ac: false,
        breakfast: false,
        parking: false,
        kitchen: false,
        gym: false,
    },
};

const searchSlice = createSlice({
    name: "search",
    initialState: { ...NO_FILTERS, results: [] },
    reducers: {
        /** Starts a new search from the home page, without old filters. */
        startSearch: (state, action) => ({
            ...state,
            ...NO_FILTERS,
            term: action.payload,
        }),
        setTerm: (state, action) => {
            state.term = action.payload;
        },
        setPriceRange: (state, action) => {
            state.priceRange = action.payload;
        },
        setSortOption: (state, action) => {
            state.sortOption = action.payload;
        },
        setFeature: (state, action) => {
            state.features[action.payload.name] = action.payload.checked;
        },
        resetFilters: (state) => ({ ...state, ...NO_FILTERS }),
        setResults: (state, action) => {
            state.results = action.payload;
        },
    },
});

export const {
    startSearch,
    setTerm,
    setPriceRange,
    setSortOption,
    setFeature,
    resetFilters,
    setResults,
} = searchSlice.actions;

export default searchSlice.reducer;
