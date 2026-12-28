import useAdminDashboard from "@/features/admin/hooks/useAdminDashboard";
import BookingBreakdown from "@/features/bookings/components/BookingBreakdown";
import DashboardPage from "@/shared/components/DashboardPage";
import DurationSelect from "@/shared/components/DurationSelect";
import Stats from "@/shared/components/Stats";
import { formatAmount } from "@/shared/lib/format";

const AdminDashboard = () => {
    const dashboard = useAdminDashboard();
    const { bookings, total, profit, users } = dashboard.stats;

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
                    ["Bookings", bookings],
                    ["Total booked", `₹${formatAmount(total)}`],
                    ["Our fee", `₹${formatAmount(profit)}`],
                    ["Users", users],
                ]}
            />
            <BookingBreakdown
                waiting={dashboard.pendingOrders}
                confirmed={dashboard.successOrders}
                cancelled={dashboard.cancelledOrders}
            />
        </DashboardPage>
    );
};

export default AdminDashboard;
