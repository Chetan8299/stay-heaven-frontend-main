import OrderDetailsDialog from "@/features/bookings/components/OrderDetailsDialog";
import OrdersTable from "@/features/bookings/components/OrdersTable";
import useOrderRequests from "@/features/seller/hooks/useOrderRequests";
import DashboardPage from "@/shared/components/DashboardPage";

const OrderRequests = () => {
    const { isLoading, orders, approveOrder, selectedOrder, setSelectedOrder } =
        useOrderRequests();

    return (
        <DashboardPage title="New bookings" isLoading={isLoading}>
            <OrdersTable
                orders={orders}
                onSelect={setSelectedOrder}
                onDecide={approveOrder}
                empty="No bookings are waiting for you."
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

export default OrderRequests;
