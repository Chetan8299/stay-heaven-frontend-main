import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addOrder, setOrders } from "@/features/admin/state/adminSlice";
import filterOrders from "@/features/bookings/lib/filterOrders";
import { getOrders } from "@/features/admin/services/adminService";
import useLoad from "@/shared/hooks/useLoad";
import useSocketEvent from "@/shared/hooks/useSocketEvent";
import useTableFilters from "@/shared/hooks/useTableFilters";

export default function useAdminBookings() {
    const orders = useSelector((state) => state.admin.orders);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const filters = useTableFilters();
    const dispatch = useDispatch();

    const { isLoading } = useLoad(async () => {
        dispatch(setOrders(await getOrders()));
    });

    useSocketEvent("order_is_created", ({ order }) => dispatch(addOrder(order)));

    return {
        isLoading,
        filters,
        orders: filterOrders(orders, filters),
        selectedOrder,
        setSelectedOrder,
    };
}
