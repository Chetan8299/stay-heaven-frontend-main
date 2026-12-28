import { useState } from "react";
import filterOrders from "@/features/bookings/lib/filterOrders";
import useTableFilters from "@/shared/hooks/useTableFilters";
import useSellerOrders from "./useSellerOrders";

export default function useSellerBookings() {
    const { isLoading, orders } = useSellerOrders();
    const [selectedOrder, setSelectedOrder] = useState(null);
    const filters = useTableFilters();

    return {
        isLoading,
        filters,
        orders: filterOrders(orders, filters),
        selectedOrder,
        setSelectedOrder,
    };
}
