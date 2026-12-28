import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    hotels: [],
    orders: [],
    dashboard: { totalRevenue: 0, totalCreatedPlaces: 0, receivedOrders: [] },
};

const sellerSlice = createSlice({
    name: "seller",
    initialState,
    reducers: {
        setHotels: (state, action) => {
            state.hotels = action.payload;
        },
        /** Updates a hotel we have, keeping its revenue. Ignores other hotels. */
        updateHotel: (state, action) => {
            const hotel = state.hotels.find(({ _id }) => _id === action.payload._id);
            if (hotel) Object.assign(hotel, action.payload);
        },
        removeHotel: (state, action) => {
            state.hotels = state.hotels.filter(({ _id }) => _id !== action.payload);
        },
        setOrders: (state, action) => {
            state.orders = action.payload;
        },
        addOrder: (state, action) => {
            state.orders.push(action.payload);
        },
        setOrderStatus: (state, action) => {
            const { id, approvalStatus } = action.payload;
            const order = state.orders.find(({ _id }) => _id === id);
            if (order) order.approvalStatus = approvalStatus;
        },
        setDashboard: (state, action) => {
            state.dashboard = action.payload;
        },
    },
});

export const {
    setHotels,
    updateHotel,
    removeHotel,
    setOrders,
    addOrder,
    setOrderStatus,
    setDashboard,
} = sellerSlice.actions;

export default sellerSlice.reducer;
