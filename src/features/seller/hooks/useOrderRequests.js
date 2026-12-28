import { useState } from "react";
import { useDispatch } from "react-redux";
import { setOrderStatus } from "@/features/seller/state/sellerSlice";
import { setOrderApproval } from "@/features/seller/services/sellerService";
import useAction from "@/shared/hooks/useAction";
import useSellerOrders from "./useSellerOrders";

export default function useOrderRequests() {
    const { isLoading, orders } = useSellerOrders();
    const [selectedOrder, setSelectedOrder] = useState(null);
    const dispatch = useDispatch();
    const run = useAction();

    const approveOrder = async (id, approvalStatus) => {
        const saved = await run(
            () => setOrderApproval(id, approvalStatus),
            approvalStatus === "confirmed" ? "Booking confirmed" : "Booking rejected",
        );
        if (saved) dispatch(setOrderStatus({ id, approvalStatus }));
    };

    return {
        isLoading,
        orders: orders.filter((order) => order.approvalStatus === "in-progress"),
        approveOrder,
        selectedOrder,
        setSelectedOrder,
    };
}
