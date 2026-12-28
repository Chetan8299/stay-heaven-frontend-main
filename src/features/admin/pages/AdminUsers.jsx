import HotelDialog from "@/features/admin/components/HotelDialog";
import UserFilterDialog from "@/features/admin/components/UserFilterDialog";
import UsersTable from "@/features/admin/components/UsersTable";
import useAdminUsers from "@/features/admin/hooks/useAdminUsers";
import OrderDetailsDialog from "@/features/bookings/components/OrderDetailsDialog";
import DashboardPage from "@/shared/components/DashboardPage";
import TableToolbar from "@/shared/components/TableToolbar";

const AdminUsers = () => {
    const { isLoading, details, closeDetails, filters, users, showDetails, setFlag } =
        useAdminUsers();

    return (
        <DashboardPage title="Users" isLoading={isLoading}>
            <TableToolbar filters={filters} placeholder="Name or email" />
            <UserFilterDialog filters={filters} />
            <UsersTable
                users={users}
                showDetails={showDetails}
                setFlag={setFlag}
                empty="Nobody matches your search or filters."
            />
            {details?.type === "hotel" && (
                <HotelDialog hotel={details.item} onClose={closeDetails} />
            )}
            {details?.type === "order" && (
                <OrderDetailsDialog
                    order={details.item}
                    showPayment
                    onClose={closeDetails}
                />
            )}
        </DashboardPage>
    );
};

export default AdminUsers;
