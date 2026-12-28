import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    isLoggedIn: false,
    userData: {},
};

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        toggleLogin: (state, action) => {
            state.isLoggedIn = action.payload;
        },
        setUser: (state, action) => {
            state.userData = action.payload;
        },
        updateUser: (state, action) => {
            Object.assign(state.userData, action.payload);
        },
    },
});

export const { toggleLogin, setUser, updateUser } = userSlice.actions;

export default userSlice.reducer;
