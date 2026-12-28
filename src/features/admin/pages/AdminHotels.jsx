import AdminHotelsTable from "@/features/admin/components/AdminHotelsTable";
import useAdminHotels from "@/features/admin/hooks/useAdminHotels";
import HotelFilterDialog from "@/features/hotels/components/HotelFilterDialog";
import DashboardPage from "@/shared/components/DashboardPage";
import TableToolbar from "@/shared/components/TableToolbar";
import { formatAmount } from "@/shared/lib/format";

const AdminHotels = () => {
    const { isLoading, filters, hotels, approveHotel } = useAdminHotels();

    return (
        <DashboardPage title="Hotels" isLoading={isLoading}>
            <TableToolbar filters={filters} placeholder="Name, city, state or owner" />
            <HotelFilterDialog filters={filters} />
            <AdminHotelsTable
                label="Hotels"
                hotels={hotels}
                empty={
                    filters.isActive
                        ? "Nothing matches your search or filters."
                        : "No hotels yet."
                }
                columns={[
                    {
                        header: "Host earned",
                        cell: (hotel) => `₹${formatAmount(hotel.revenue ?? 0)}`,
                    },
                    {
                        header: "Status",
                        cell: (hotel) => (
                            <select
                                aria-label={`Status of ${hotel.title}`}
                                value={hotel.approvalStatus}
                                onChange={(e) =>
                                    approveHotel(hotel._id, e.target.value)
                                }
                            >
                                {hotel.approvalStatus === "pending" && (
                                    <option value="pending" disabled>
                                        Waiting
                                    </option>
                                )}
                                <option value="approved">Approved</option>
                                <option value="rejected">Rejected</option>
                            </select>
                        ),
                    },
                ]}
            />
        </DashboardPage>
    );
};

export default AdminHotels;
