import { post } from "@/shared/services/api";

export const getDashboard = (duration) => post("/admin/admin-dashboard", { duration });

export const getOrders = async () => (await post("/admin/all-orders")).orders;

export const getHotels = async () => (await post("/admin/all-hotels")).hotels;

export const setHotelApproval = (id, approvalStatus) =>
    post("/admin/hotel-approval", { id, approvalStatus });

export const getUsers = async () => (await post("/admin/all-users")).users;

export const makeAdmin = (id) => post("/admin/make-admin", { id });
export const removeAdmin = (id) => post("/admin/remove-admin", { id });

export const makeSeller = (id) => post("/admin/make-creator", { id });
export const removeSeller = (id) => post("/admin/remove-creator", { id });
export const rejectSeller = (id) => post("/admin/reject-seller", { id });

export const banUser = (id) => post("/admin/ban-user", { id });
export const unbanUser = (id) => post("/admin/unban-user", { id });
