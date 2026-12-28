import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    users: [],
    hotels: [],
    orders: [],
    dashboard: { orders: [], userCount: 0 },
};

const update = (list, { id, changes }) => {
    const item = list.find((entry) => entry._id === id);
    if (item) Object.assign(item, changes);
};

const adminSlice = createSlice({
    name: "admin",
    initialState,
    reducers: {
        setUsers: (state, action) => {
            state.users = action.payload;
        },
        addUser: (state, action) => {
            state.users.push(action.payload);
        },
        updateUser: (state, action) => update(state.users, action.payload),
        setHotels: (state, action) => {
            state.hotels = action.payload;
        },
        /** Adds a hotel, or replaces the copy we have. */
        saveHotel: (state, action) => {
            const hotel = action.payload;
            const existing = state.hotels.find(({ _id }) => _id === hotel._id);
            if (!existing) {
                state.hotels.push(hotel);
                return;
            }
            // Some events carry only the owner's id: keep the details we have.
            const { owner } = existing;
            Object.assign(existing, hotel);
            if (typeof hotel.owner === "string") existing.owner = owner;
        },
        updateHotel: (state, action) => update(state.hotels, action.payload),
        removeHotel: (state, action) => {
            state.hotels = state.hotels.filter(({ _id }) => _id !== action.payload);
        },
        setOrders: (state, action) => {
            state.orders = action.payload;
        },
        addOrder: (state, action) => {
            state.orders.push(action.payload);
        },
        setDashboard: (state, action) => {
            state.dashboard = action.payload;
        },
    },
});

export const {
    setUsers,
    addUser,
    updateUser,
    setHotels,
    saveHotel,
    updateHotel,
    removeHotel,
    setOrders,
    addOrder,
    setDashboard,
} = adminSlice.actions;

export default adminSlice.reducer;
