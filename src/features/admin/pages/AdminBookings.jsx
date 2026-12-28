import useAdminBookings from "@/features/admin/hooks/useAdminBookings";
import AdminBookingsTable from "@/features/admin/components/AdminBookingsTable";
import OrderDetailsModal from "@/features/bookings/components/OrderDetailsModal";
import OrderFilterDialog from "@/features/bookings/components/OrderFilterDialog";
import TableToolbar from "@/shared/components/TableToolbar";
import Preloader from "@/shared/components/Preloader";

const AdminBookings = () => {
    const { isLoading, selectedOrder, filters, orders, setSelectedOrder } =
        useAdminBookings();

    if (isLoading) return <Preloader />;

    return (
        <div className="mt-10 px-4 sm:px-6 lg:px-8">
            {selectedOrder && (
                <OrderDetailsModal
                    order={selectedOrder}
                    showCustomer={true}
                    onClose={() => setSelectedOrder(null)}
                />
            )}
            <h1 className="text-3xl font-bold mb-6 text-emerald-900 max-md:text-2xl max-sm:text-xl max-md:text-center">
                Bookings
            </h1>

            <TableToolbar filters={filters} buttonClassName="max-md:ml-[-1.5rem]" />
            <OrderFilterDialog
                filters={filters}
                sortTitle="Sort Price and Profit by:"
            />

            <AdminBookingsTable orders={orders} onSelect={setSelectedOrder} />
        </div>
    );
};

export default AdminBookings;
