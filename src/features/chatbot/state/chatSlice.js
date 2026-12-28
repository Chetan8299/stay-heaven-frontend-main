import { createSlice } from "@reduxjs/toolkit";

const GREETING =
    "Hi! I can find hotels, book a stay, show your bookings or file a complaint.";

const chatSlice = createSlice({
    name: "chat",
    initialState: {
        isOpen: false,
        isSending: false,
        messages: [{ from: "bot", text: GREETING }],
    },
    reducers: {
        setOpen: (state, action) => {
            state.isOpen = action.payload;
        },
        setSending: (state, action) => {
            state.isSending = action.payload;
        },
        addMessage: (state, action) => {
            state.messages.push(action.payload);
        },
    },
});

export const { setOpen, setSending, addMessage } = chatSlice.actions;

export default chatSlice.reducer;
