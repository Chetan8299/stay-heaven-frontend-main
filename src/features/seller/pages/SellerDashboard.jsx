import BookingBreakdown from "@/features/bookings/components/BookingBreakdown";
import useSellerDashboard from "@/features/seller/hooks/useSellerDashboard";
import DashboardPage from "@/shared/components/DashboardPage";
import DurationSelect from "@/shared/components/DurationSelect";
import Stats from "@/shared/components/Stats";
import { formatAmount } from "@/shared/lib/format";

const SellerDashboard = () => {
    const dashboard = useSellerDashboard();

    return (
        <DashboardPage
            title="Dashboard"
            isLoading={dashboard.isLoading}
            actions={
                <DurationSelect
                    duration={dashboard.duration}
                    onChange={dashboard.changeDuration}
                />
            }
        >
            <Stats
                items={[
                    ["Confirmed sales", `₹${formatAmount(dashboard.revenue)}`],
                    ["Hotels", dashboard.hotels],
                    ["Confirmed bookings", dashboard.confirmedBookings],
                ]}
            />
            <BookingBreakdown
                waiting={dashboard.inprogressBookings}
                confirmed={dashboard.confirmedBookings}
                cancelled={dashboard.cancelledBookings}
            />
        </DashboardPage>
    );
};

export default SellerDashboard;
