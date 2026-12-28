import useOrderRequests from "@/features/seller/hooks/useOrderRequests";
import OrderRequestsTable from "@/features/seller/components/OrderRequestsTable";
import Preloader from "@/shared/components/Preloader";

const OrderRequests = () => {
    const { isLoading, orders, approveOrder } = useOrderRequests();

    if (isLoading) return <Preloader />;

    return (
        <div className="mt-10 px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold mb-6 text-emerald-900 max-md:text-2xl max-sm:text-xl max-md:text-center">
                Pending Orders
            </h1>
            <OrderRequestsTable orders={orders} approveOrder={approveOrder} />
        </div>
    );
};

export default OrderRequests;
