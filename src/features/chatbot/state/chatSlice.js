import { createSlice } from "@reduxjs/toolkit";

const GREETING =
    "Hi! I can find hotels, book a stay, show your bookings or file a complaint.";

const chatSlice = createSlice({
    name: "chat",
    initialState: {
        isOpen: false,
        isSending: false,
        draft: "", // the reply being written
        messages: [{ from: "bot", text: GREETING }],
    },
    reducers: {
        setOpen: (state, action) => {
            state.isOpen = action.payload;
        },
        setSending: (state, action) => {
            state.isSending = action.payload;
        },
        setDraft: (state, action) => {
            state.draft = action.payload;
        },
        // A finished message replaces the draft.
        addMessage: (state, action) => {
            state.messages.push(action.payload);
            state.draft = "";
        },
    },
});

export const { setOpen, setSending, setDraft, addMessage } = chatSlice.actions;

export default chatSlice.reducer;
