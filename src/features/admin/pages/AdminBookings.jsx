import OrderDetailsDialog from "@/features/bookings/components/OrderDetailsDialog";
import OrderFilterDialog from "@/features/bookings/components/OrderFilterDialog";
import OrdersTable from "@/features/bookings/components/OrdersTable";
import useAdminBookings from "@/features/admin/hooks/useAdminBookings";
import DashboardPage from "@/shared/components/DashboardPage";
import TableToolbar from "@/shared/components/TableToolbar";

const AdminBookings = () => {
    const { isLoading, filters, orders, selectedOrder, setSelectedOrder } =
        useAdminBookings();

    return (
        <DashboardPage title="Bookings" isLoading={isLoading}>
            <TableToolbar filters={filters} placeholder="Hotel name" />
            <OrderFilterDialog filters={filters} />
            <OrdersTable
                orders={orders}
                forAdmin
                onSelect={setSelectedOrder}
                empty={
                    filters.isActive
                        ? "Nothing matches your search or filters."
                        : "No bookings yet."
                }
            />
            {selectedOrder && (
                <OrderDetailsDialog
                    order={selectedOrder}
                    showPayment
                    onClose={() => setSelectedOrder(null)}
                />
            )}
        </DashboardPage>
    );
};

export default AdminBookings;
