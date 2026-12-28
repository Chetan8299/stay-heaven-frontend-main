import OrderDetailsDialog from "@/features/bookings/components/OrderDetailsDialog";
import OrderFilterDialog from "@/features/bookings/components/OrderFilterDialog";
import OrdersTable from "@/features/bookings/components/OrdersTable";
import useSellerBookings from "@/features/seller/hooks/useSellerBookings";
import DashboardPage from "@/shared/components/DashboardPage";
import TableToolbar from "@/shared/components/TableToolbar";

const SellerBookings = () => {
    const { isLoading, filters, orders, selectedOrder, setSelectedOrder } =
        useSellerBookings();

    return (
        <DashboardPage title="All bookings" isLoading={isLoading}>
            <TableToolbar filters={filters} placeholder="Hotel name" />
            <OrderFilterDialog filters={filters} />
            <OrdersTable
                orders={orders}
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
                    onClose={() => setSelectedOrder(null)}
                />
            )}
        </DashboardPage>
    );
};

export default SellerBookings;
