import { motion } from "framer-motion";
import PieActiveArc from "@/shared/components/PieActiveArc";

const SellerBookingOverview = ({
    inprogressBookings,
    confirmedBookings,
    cancelledBookings,
}) => (
    <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="flex items-center justify-center mt-10"
    >
        <div className="w-full my-10 flex flex-col gap-5 rounded-xl bg-gradient-to-br from-white via-gray-50 to-gray-100 h-fit pt-10 pb-10 shadow-[0_8px_30px_rgb(0,0,0,0.42)] border border-gray-100 backdrop-blur-sm hover:shadow-[0_8px_30px_rgb(0,0,0,0.16)] transition-all duration-300">
            <PieActiveArc
                data={[
                    {
                        id: 0,
                        value: inprogressBookings,
                        label: "In-progress Bookings",
                    },
                    {
                        id: 1,
                        value: confirmedBookings,
                        label: "Confirmed Bookings",
                    },
                    {
                        id: 2,
                        value: cancelledBookings,
                        label: "Cancelled Bookings",
                    },
                ]}
            />
        </div>
    </motion.section>
);

export default SellerBookingOverview;
