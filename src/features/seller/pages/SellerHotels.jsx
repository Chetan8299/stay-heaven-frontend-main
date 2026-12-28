import { Link } from "react-router-dom";
import HotelFilterDialog from "@/features/hotels/components/HotelFilterDialog";
import DeleteHotelDialog from "@/features/seller/components/DeleteHotelDialog";
import EditHotel from "@/features/seller/components/EditHotel";
import SellerHotelsTable from "@/features/seller/components/SellerHotelsTable";
import useSellerHotels from "@/features/seller/hooks/useSellerHotels";
import DashboardPage from "@/shared/components/DashboardPage";
import TableToolbar from "@/shared/components/TableToolbar";

const SellerHotels = () => {
    const {
        isLoading,
        hotelToEdit,
        filters,
        deleteId,
        requestDelete,
        hotels,
        undoDelete,
        setHotelToEdit,
        setDeleteId,
    } = useSellerHotels();

    return (
        <DashboardPage
            title="Your hotels"
            isLoading={isLoading}
            actions={
                <Link to="/seller/requests" className="sh-btn">
                    Add a hotel
                </Link>
            }
        >
            <TableToolbar filters={filters} placeholder="Name, city or state" />
            <HotelFilterDialog filters={filters} />
            <SellerHotelsTable
                hotels={hotels}
                onEdit={setHotelToEdit}
                onUndoDelete={undoDelete}
                onDelete={setDeleteId}
                empty={
                    filters.isActive
                        ? "Nothing matches your search or filters."
                        : "You haven't added a hotel yet."
                }
            />
            {hotelToEdit && (
                <EditHotel hotel={hotelToEdit} onClose={() => setHotelToEdit(null)} />
            )}
            {deleteId && (
                <DeleteHotelDialog
                    onClose={() => setDeleteId(null)}
                    onSubmit={requestDelete}
                />
            )}
        </DashboardPage>
    );
};

export default SellerHotels;
