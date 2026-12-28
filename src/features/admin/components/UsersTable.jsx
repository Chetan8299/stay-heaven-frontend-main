import UserRow from "@/features/admin/components/UserRow";
import TableHead from "@/shared/components/TableHead";

const UsersTable = ({ users, showDetails, setFlag }) => (
    <div className="overflow-x-auto mr-6 ml-6 rounded-lg max-md:ml-2">
        <table className="min-w-full divide-y divide-gray-200">
            <TableHead
                headers={[
                    "S.No.",
                    "Username",
                    "Email",
                    "Full Name",
                    "Phone Number",
                    "Past Bookings",
                    "Admin",
                    "Seller",
                    "Created Hotels",
                    "Orders",
                    "Ban",
                    "Address",
                    "Aadhaar Card",
                    "Pan Card",
                ]}
                cellClassName="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider"
            />
            <tbody className="bg-white divide-y divide-gray-200">
                {users.map((user, index) => (
                    <UserRow
                        key={user._id}
                        index={index}
                        user={user}
                        showDetails={showDetails}
                        setFlag={setFlag}
                    />
                ))}
            </tbody>
        </table>
    </div>
);

export default UsersTable;
