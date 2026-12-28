import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setDashboard } from "@/features/seller/state/sellerSlice";
import { getDashboard } from "@/features/seller/services/sellerService";
import useLoad from "@/shared/hooks/useLoad";
import useWindowWidth from "@/shared/hooks/useWindowWidth";

export default function useSellerDashboard() {
    const dashboard = useSelector((state) => state.seller.dashboard);
    const [duration, setDuration] = useState("overall");
    const isMobile = useWindowWidth() < 768;
    const dispatch = useDispatch();

    const { isLoading, reload } = useLoad(async (selected = duration) => {
        dispatch(setDashboard(await getDashboard(selected)));
    });

    const { receivedOrders, totalRevenue, totalCreatedPlaces } = dashboard;
    const countByStatus = (status) =>
        receivedOrders.filter((order) => order.approvalStatus === status).length;
    const confirmedBookings = countByStatus("confirmed");
    const inprogressBookings = countByStatus("in-progress");

    return {
        isLoading,
        isMobile,
        duration,
        changeDuration: (selected) => {
            setDuration(selected);
            reload(selected);
        },
        revenue: totalRevenue,
        hotels: totalCreatedPlaces,
        confirmedBookings,
        inprogressBookings,
        cancelledBookings:
            receivedOrders.length - confirmedBookings - inprogressBookings,
    };
}
