import { createSlice } from "@reduxjs/toolkit";

const bookingsSlice = createSlice({
    name: "bookings",
    initialState: { bookings: [] },
    reducers: {
        setBookings: (state, action) => {
            state.bookings = action.payload;
        },
        addBooking: (state, action) => {
            state.bookings.push(action.payload);
        },
        replaceBooking: (state, action) => {
            state.bookings = state.bookings.map((booking) =>
                booking._id === action.payload._id ? action.payload : booking,
            );
        },
    },
});

export const { setBookings, addBooking, replaceBooking } = bookingsSlice.actions;

export default bookingsSlice.reducer;
