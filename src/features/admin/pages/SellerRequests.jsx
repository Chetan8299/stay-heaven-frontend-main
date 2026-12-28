import useSellerRequests from "@/features/admin/hooks/useSellerRequests";
import SellerRequestsTable from "@/features/admin/components/SellerRequestsTable";
import Preloader from "@/shared/components/Preloader";

const SellerRequests = () => {
    const { isLoading, users, approveSeller, rejectSeller } = useSellerRequests();

    if (isLoading) return <Preloader />;

    return (
        <div className="mt-10 px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold mb-6 text-emerald-900 max-md:text-2xl max-sm:text-xl max-md:text-center">
                Seller Requests
            </h1>
            <SellerRequestsTable
                users={users}
                approveSeller={approveSeller}
                rejectSeller={rejectSeller}
            />
        </div>
    );
};

export default SellerRequests;
