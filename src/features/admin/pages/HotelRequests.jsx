import useHotelRequests from "@/features/admin/hooks/useHotelRequests";
import HotelRequestsTable from "@/features/admin/components/HotelRequestsTable";
import Preloader from "@/shared/components/Preloader";

const HotelRequests = () => {
    const { isLoading, hotels, approveHotel } = useHotelRequests();

    if (isLoading) return <Preloader />;

    return (
        <div className="mt-10 px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold mb-6 text-emerald-900 max-md:text-2xl max-sm:text-xl max-md:text-center">
                Hotels Request
            </h1>
            <HotelRequestsTable hotels={hotels} approveHotel={approveHotel} />
        </div>
    );
};

export default HotelRequests;
