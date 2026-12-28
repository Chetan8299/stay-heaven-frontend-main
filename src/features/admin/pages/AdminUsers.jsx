import useAdminUsers from "@/features/admin/hooks/useAdminUsers";
import UserDetailsModal from "@/features/admin/components/UserDetailsModal";
import UserFilterDialog from "@/features/admin/components/UserFilterDialog";
import UsersTable from "@/features/admin/components/UsersTable";
import TableToolbar from "@/shared/components/TableToolbar";
import Preloader from "@/shared/components/Preloader";

const AdminUsers = () => {
    const {
        isLoading,
        details,
        closeDetails,
        openHotel,
        filters,
        users,
        showDetails,
        setFlag,
    } = useAdminUsers();

    if (isLoading) return <Preloader />;

    return (
        <div className="mt-10">
            <h1 className="text-3xl font-bold mb-6 text-emerald-900 px-4 max-md:text-2xl max-sm:text-xl max-md:text-center">
                Users
            </h1>
            {details && (
                <UserDetailsModal
                    details={details}
                    onClose={closeDetails}
                    onOpenHotel={openHotel}
                />
            )}
            <TableToolbar filters={filters} buttonClassName="max-md:ml-[-2rem]" />
            <UserFilterDialog filters={filters} />
            <UsersTable users={users} showDetails={showDetails} setFlag={setFlag} />
        </div>
    );
};

export default AdminUsers;
