import { createSlice } from "@reduxjs/toolkit";

/** The unsaved changes while a user edits their profile. */
const profileSlice = createSlice({
    name: "profile",
    initialState: { editMode: false, draft: {} },
    reducers: {
        startEditing: (state, action) => {
            state.editMode = true;
            state.draft = action.payload;
        },
        changeDraft: (state, action) => {
            Object.assign(state.draft, action.payload);
        },
        stopEditing: (state) => {
            state.editMode = false;
            state.draft = {};
        },
    },
});

export const { startEditing, changeDraft, stopEditing } = profileSlice.actions;

export default profileSlice.reducer;
