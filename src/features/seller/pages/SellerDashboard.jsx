import useSellerDashboard from "@/features/seller/hooks/useSellerDashboard";
import { motion } from "framer-motion";
import SellerBookingOverview from "@/features/seller/components/SellerBookingOverview";
import SellerDurationSelect from "@/features/seller/components/SellerDurationSelect";
import SellerStats from "@/features/seller/components/SellerStats";
import Preloader from "@/shared/components/Preloader";

const SellerDashboard = () => {
    const {
        isLoading,
        duration,
        changeDuration,
        isMobile,
        revenue,
        hotels,
        confirmedBookings,
        inprogressBookings,
        cancelledBookings,
    } = useSellerDashboard();

    if (isLoading) return <Preloader />;

    return (
        <div className="sell mt-12 w-full h-fit px-5 md:px-10">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-2xl md:text-3xl font-semibold text-gray-800 mb-4 md:mb-0"
                >
                    Hi, Welcome Back 👋
                </motion.h1>
                <SellerDurationSelect duration={duration} onChange={changeDuration} />
            </div>

            <SellerStats
                isMobile={isMobile}
                revenue={revenue}
                hotels={hotels}
                confirmedBookings={confirmedBookings}
            />

            <SellerBookingOverview
                inprogressBookings={inprogressBookings}
                confirmedBookings={confirmedBookings}
                cancelledBookings={cancelledBookings}
            />
        </div>
    );
};

export default SellerDashboard;
