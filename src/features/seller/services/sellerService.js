import { post } from "@/shared/services/api";

export const requestSellerAccess = ({ address, aadhaar, pan }) =>
    post("/user/get-seller-data", { address, aadhaar, pan });

export const getDashboard = (duration) =>
    post("/user/get-seller-dashboard-data", { duration });

export const getOrders = async () => (await post("/user/get-orders")).orders;

export const setOrderApproval = (id, approvalStatus) =>
    post("/user/approve-order", { id, approvalStatus });
