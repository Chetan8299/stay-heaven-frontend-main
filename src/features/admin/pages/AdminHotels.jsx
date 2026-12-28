import useAdminHotels from "@/features/admin/hooks/useAdminHotels";
import AdminHotelsTable from "@/features/admin/components/AdminHotelsTable";
import HotelFilterDialog from "@/features/hotels/components/HotelFilterDialog";
import TableToolbar from "@/shared/components/TableToolbar";
import Preloader from "@/shared/components/Preloader";

const AdminHotels = () => {
    const { isLoading, filters, hotels, approveHotel } = useAdminHotels();

    if (isLoading) return <Preloader />;

    return (
        <div className="mt-10 w-full mx-auto px-2 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold mb-6 text-emerald-900 max-md:text-2xl max-sm:text-xl max-md:text-center">
                Hotels List
            </h1>
            <TableToolbar filters={filters} />
            <HotelFilterDialog filters={filters} />

            <AdminHotelsTable hotels={hotels} onApprovalChange={approveHotel} />
        </div>
    );
};

export default AdminHotels;
