import { useDispatch, useSelector } from "react-redux";
import {
    addOrder,
    setOrders,
    setOrderStatus,
} from "@/features/seller/state/sellerSlice";
import { getOrders } from "@/features/seller/services/sellerService";
import useLoad from "@/shared/hooks/useLoad";
import useSocketEvent from "@/shared/hooks/useSocketEvent";

/** The orders for this seller's hotels, kept up to date. */
export default function useSellerOrders() {
    const user = useSelector((state) => state.user.userData);
    const orders = useSelector((state) => state.seller.orders);
    const dispatch = useDispatch();

    const { isLoading } = useLoad(async () => {
        dispatch(setOrders(await getOrders()));
    });

    // Admins receive every order, so keep only this seller's.
    useSocketEvent("order_is_created", ({ order }) => {
        if (order.hotel.owner === user._id) dispatch(addOrder(order));
    });
    useSocketEvent("order_is_accepted_or_rejected", ({ _id, approvalStatus }) =>
        dispatch(setOrderStatus({ id: _id, approvalStatus })),
    );

    return { isLoading, orders };
}
