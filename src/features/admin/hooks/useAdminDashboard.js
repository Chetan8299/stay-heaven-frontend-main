import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setDashboard } from "@/features/admin/state/adminSlice";
import { getDashboard } from "@/features/admin/services/adminService";
import { platformFee } from "@/features/bookings/lib/fees";
import useLoad from "@/shared/hooks/useLoad";

export default function useAdminDashboard() {
    const { orders, userCount } = useSelector((state) => state.admin.dashboard);
    const [duration, setDuration] = useState("overall");
    const dispatch = useDispatch();

    const { isLoading, reload } = useLoad(async (selected = duration) => {
        const data = await getDashboard(selected);
        dispatch(setDashboard({ orders: data.orders, userCount: data.users.length }));
    });

    const total = orders.reduce((sum, order) => sum + order.amount, 0);
    const countByStatus = (status) =>
        orders.filter((order) => order.approvalStatus === status).length;

    return {
        isLoading,
        duration,
        changeDuration: (selected) => {
            setDuration(selected);
            reload(selected);
        },
        stats: {
            bookings: orders.length,
            total,
            profit: platformFee(total),
            users: userCount,
        },
        pendingOrders: countByStatus("in-progress"),
        successOrders: countByStatus("confirmed"),
        cancelledOrders: countByStatus("cancelled"),
    };
}
