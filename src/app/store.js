import { configureStore } from "@reduxjs/toolkit";
import admin from "@/features/admin/state/adminSlice";
import user from "@/features/auth/state/userSlice";
import bookings from "@/features/bookings/state/bookingsSlice";
import chat from "@/features/chatbot/state/chatSlice";
import hotels from "@/features/hotels/state/hotelsSlice";
import search from "@/features/hotels/state/searchSlice";
import profile from "@/features/profile/state/profileSlice";
import seller from "@/features/seller/state/sellerSlice";

export const store = configureStore({
    reducer: { admin, user, bookings, chat, hotels, search, profile, seller },
});
