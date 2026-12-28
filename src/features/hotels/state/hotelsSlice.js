import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    hotels: [], // approved hotels on the home page
    hotel: {}, // the hotel on the details page
    reviews: [],
};

const hotelsSlice = createSlice({
    name: "hotels",
    initialState,
    reducers: {
        setHotels: (state, action) => {
            state.hotels = action.payload;
        },
        removeHotel: (state, action) => {
            state.hotels = state.hotels.filter(({ _id }) => _id !== action.payload);
        },
        /** Shows a hotel only while it is approved. */
        applyApproval: (state, action) => {
            const hotel = action.payload;
            state.hotels = state.hotels.filter(({ _id }) => _id !== hotel._id);
            if (hotel.approvalStatus === "approved") state.hotels.push(hotel);
        },
        setHotel: (state, action) => {
            state.hotel = action.payload;
            state.reviews = action.payload.comments ?? [];
        },
        addReview: (state, action) => {
            state.reviews.push(action.payload);
        },
        removeReview: (state, action) => {
            state.reviews = state.reviews.filter(({ _id }) => _id !== action.payload);
        },
    },
});

export const {
    setHotels,
    removeHotel,
    applyApproval,
    setHotel,
    addReview,
    removeReview,
} = hotelsSlice.actions;

export default hotelsSlice.reducer;
