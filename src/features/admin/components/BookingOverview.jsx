import PieActiveArc from "@/shared/components/PieActiveArc";

const BookingOverview = ({ pendingOrders, successOrders, cancelledOrders }) => (
    <section className="flex items-center justify-center mt-6 sm:mt-8 md:mt-10">
        <div className="w-full sm:w-4/5 md:w-3/4 lg:w-1/2 my-6 sm:my-8 md:my-10 flex flex-col gap-5 rounded-xl bg-white shadow-lg h-fit pb-6 sm:pb-8 md:pb-10">
            <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-center text-gray-800 pt-5">
                Booking Overview
            </h2>
            <div className="px-2 sm:px-4 md:px-6 flex items-center justify-center">
                <PieActiveArc
                    data={[
                        {
                            id: 0,
                            value: pendingOrders,
                            label: "Pending Bookings",
                        },
                        {
                            id: 1,
                            value: successOrders,
                            label: "Successful Bookings",
                        },
                        {
                            id: 2,
                            value: cancelledOrders,
                            label: "Cancelled Bookings",
                        },
                    ]}
                />
            </div>
        </div>
    </section>
);

export default BookingOverview;
