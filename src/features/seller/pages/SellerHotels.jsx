import useSellerHotels from "@/features/seller/hooks/useSellerHotels";
import HotelFilterDialog from "@/features/hotels/components/HotelFilterDialog";
import DeleteHotelDialog from "@/features/seller/components/DeleteHotelDialog";
import EditHotel from "@/features/seller/components/EditHotel";
import SellerHotelsTable from "@/features/seller/components/SellerHotelsTable";
import TableToolbar from "@/shared/components/TableToolbar";
import Preloader from "@/shared/components/Preloader";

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

    if (isLoading) return <Preloader />;

    return (
        <div className="mt-10 ml-2">
            <h1 className="text-3xl font-bold mb-6 text-emerald-900 px-4 max-md:text-2xl max-sm:text-xl max-md:text-center">
                Hotels List
            </h1>
            {hotelToEdit && (
                <EditHotel hotel={hotelToEdit} onClose={() => setHotelToEdit(null)} />
            )}
            <TableToolbar
                filters={filters}
                className="w-[77vw]"
                buttonClassName="max-md:ml-[-.75rem]"
            />

            <HotelFilterDialog filters={filters} />

            {deleteId && (
                <DeleteHotelDialog
                    onClose={() => setDeleteId(null)}
                    onSubmit={requestDelete}
                />
            )}
            <SellerHotelsTable
                hotels={hotels}
                onEdit={setHotelToEdit}
                onUndoDelete={undoDelete}
                onDelete={setDeleteId}
            />
        </div>
    );
};

export default SellerHotels;
