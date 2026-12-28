import useSellerBookings from "@/features/seller/hooks/useSellerBookings";
import OrderDetailsModal from "@/features/bookings/components/OrderDetailsModal";
import OrderFilterDialog from "@/features/bookings/components/OrderFilterDialog";
import SellerBookingsTable from "@/features/seller/components/SellerBookingsTable";
import TableToolbar from "@/shared/components/TableToolbar";
import Preloader from "@/shared/components/Preloader";

const SellerBookings = () => {
    const { isLoading, selectedOrder, filters, orders, setSelectedOrder } =
        useSellerBookings();

    if (isLoading) return <Preloader />;

    return (
        <div className="mt-10 px-4 sm:px-6 lg:px-8">
            {selectedOrder && (
                <OrderDetailsModal
                    order={selectedOrder}
                    onClose={() => setSelectedOrder(null)}
                />
            )}
            <h1 className="text-3xl font-bold mb-6 text-emerald-900 max-md:text-2xl max-sm:text-xl max-md:text-center">
                Bookings
            </h1>
            <TableToolbar
                filters={filters}
                buttonClassName="max-md:w-fit max-md:ml-[-1.5rem]"
            />
            <OrderFilterDialog filters={filters} sortTitle="Sort Amount:" />

            <SellerBookingsTable orders={orders} onSelect={setSelectedOrder} />
        </div>
    );
};

export default SellerBookings;
