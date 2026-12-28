import { createSlice } from "@reduxjs/toolkit";

/** The top of the price slider. There it means this price or more. */
export const MAX_PRICE = 50000;

const NO_FILTERS = {
    term: "",
    priceRange: [0, MAX_PRICE],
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
        /** Starts a new search from the home page, without old filters except the wanted facilities. */
        startSearch: (state, { payload: { term, facilities } }) => {
            Object.assign(state, NO_FILTERS, { term });
            state.features = Object.fromEntries(
                Object.keys(NO_FILTERS.features).map((name) => [
                    name,
                    facilities.includes(name),
                ]),
            );
        },
        setTerm: (state, action) => {
            state.term = action.payload;
        },
        setPriceRange: (state, action) => {
            state.priceRange = action.payload;
        },
        setSortOption: (state, action) => {
            state.sortOption = action.payload;
        },
        toggleFeature: (state, { payload: name }) => {
            state.features[name] = !state.features[name];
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
    toggleFeature,
    resetFilters,
    setResults,
} = searchSlice.actions;

export default searchSlice.reducer;
