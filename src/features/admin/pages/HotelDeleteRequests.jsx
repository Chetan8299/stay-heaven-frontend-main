import useHotelDeleteRequests from "@/features/admin/hooks/useHotelDeleteRequests";
import DeleteReasonModal from "@/features/admin/components/DeleteReasonModal";
import DeleteRequestsTable from "@/features/admin/components/DeleteRequestsTable";
import Preloader from "@/shared/components/Preloader";

const HotelDeleteRequests = () => {
    const { isLoading, reason, hotels, approveDelete, rejectDelete, setReason } =
        useHotelDeleteRequests();

    if (isLoading) return <Preloader />;

    return (
        <div className="mt-10 px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold mb-6 text-emerald-900 max-md:text-2xl max-sm:text-xl max-md:text-center">
                Delete Request
            </h1>
            {reason && (
                <DeleteReasonModal reason={reason} onClose={() => setReason(null)} />
            )}
            <DeleteRequestsTable
                hotels={hotels}
                approveDelete={approveDelete}
                rejectDelete={rejectDelete}
                onShowReason={setReason}
            />
        </div>
    );
};

export default HotelDeleteRequests;
