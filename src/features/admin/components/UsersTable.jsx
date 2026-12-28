import PickSelect from "@/features/admin/components/PickSelect";
import { userColumns } from "@/features/admin/components/userColumns";
import UserRoles from "@/features/admin/components/UserRoles";
import DataTable from "@/shared/components/DataTable";
import { formatDay } from "@/shared/lib/format";

const orderLabel = (order) => `${order.hotel?.title}, ${formatDay(order.checkin)}`;

const UsersTable = ({ users, showDetails, setFlag, empty }) => (
    <DataTable
        label="Users"
        rows={users}
        empty={empty}
        columns={[
            ...userColumns,
            {
                header: "Role",
                cell: (user) => <UserRoles user={user} setFlag={setFlag} />,
            },
            {
                header: "Activity",
                cell: (user) => (
                    <div className="sh-picks">
                        <PickSelect
                            label="Bookings"
                            items={user.previousBookings}
                            getLabel={orderLabel}
                            onPick={(order) => showDetails("order", order)}
                        />
                        {user.isCreator && (
                            <>
                                <PickSelect
                                    label="Hotels"
                                    items={user.myCreatedPlaces}
                                    getLabel={(hotel) => hotel.title}
                                    onPick={(hotel) => showDetails("hotel", hotel)}
                                />
                                <PickSelect
                                    label="Received"
                                    items={user.receivedOrders}
                                    getLabel={orderLabel}
                                    onPick={(order) => showDetails("order", order)}
                                />
                            </>
                        )}
                    </div>
                ),
            },
        ]}
    />
);

export default UsersTable;
