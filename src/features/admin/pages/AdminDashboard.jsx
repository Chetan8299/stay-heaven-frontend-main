import useAdminDashboard from "@/features/admin/hooks/useAdminDashboard";
import AdminStats from "@/features/admin/components/AdminStats";
import BookingOverview from "@/features/admin/components/BookingOverview";
import DurationSelect from "@/features/admin/components/DurationSelect";
import Preloader from "@/shared/components/Preloader";

const AdminDashboard = () => {
    const {
        isLoading,
        duration,
        changeDuration,
        stats,
        pendingOrders,
        successOrders,
        cancelledOrders,
    } = useAdminDashboard();

    if (isLoading) return <Preloader />;

    return (
        <div
            className="mt-14 w-full h-fit px-4 sm:px-6 md:px-8 lg:px-10"
            style={{
                fontFamily: "Josefin Sans, sans-serif",
                fontOpticalSizing: "auto",
                fontWeight: 800,
                fontStyle: "normal",
            }}
        >
            {/* Header Section */}
            <div className="relative flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 md:mb-8 lg:mb-10">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
                    Hi, Welcome Back 👋
                </h1>

                <DurationSelect duration={duration} onChange={changeDuration} />
            </div>

            {/* Stats Cards Grid */}
            <AdminStats stats={stats} />

            {/* Pie Chart Section */}
            <BookingOverview
                pendingOrders={pendingOrders}
                successOrders={successOrders}
                cancelledOrders={cancelledOrders}
            />
        </div>
    );
};

export default AdminDashboard;
