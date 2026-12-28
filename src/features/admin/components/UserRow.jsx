import DocumentLink from "@/features/admin/components/DocumentLink";
import PickSelect from "@/features/admin/components/PickSelect";
import YesNoSelect from "@/features/admin/components/YesNoSelect";

const UserRow = ({ index, user, showDetails, setFlag }) => (
    <tr className="hover:bg-gray-50">
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
            {index + 1}
        </td>
        <td className="px-6 py-4 whitespace-nowrap">
            <div className="flex items-center">
                <div className="h-10 w-10 flex-shrink-0">
                    <img className="h-10 w-10 rounded-full" src={user.avatar} alt="" />
                </div>
                <div className="ml-4">
                    <div className="text-sm font-medium text-gray-900">
                        {user.username}
                    </div>
                </div>
            </div>
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
            {user.email}
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
            {user.fullName}
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
            +91 {user.phoneNumber}
        </td>
        <td className="px-6 py-4 whitespace-nowrap">
            <PickSelect
                placeholder="Order ID"
                items={user.previousBookings}
                onPick={(order) => showDetails("pastBooking", order)}
            />
        </td>
        <td className="px-6 py-4 whitespace-nowrap">
            <YesNoSelect
                value={user.isAdmin}
                onChange={(value) => setFlag(user._id, "isAdmin", value)}
            />
        </td>
        <td className="px-6 py-4 whitespace-nowrap">
            <YesNoSelect
                value={user.isCreator}
                onChange={(value) => setFlag(user._id, "isCreator", value)}
            />
        </td>
        <td className="px-6 py-4 whitespace-nowrap">
            <PickSelect
                placeholder="Hotels"
                disabled={!user.isCreator}
                items={user.myCreatedPlaces}
                getLabel={(hotel) => hotel.title}
                onPick={(hotel) => showDetails("hotel", hotel)}
            />
        </td>
        <td className="px-6 py-4 whitespace-nowrap">
            <PickSelect
                placeholder="Received Order ID"
                disabled={!user.isCreator}
                items={user.receivedOrders}
                onPick={(order) => showDetails("receivedOrder", order)}
            />
        </td>
        <td className="px-6 py-4 whitespace-nowrap">
            <YesNoSelect
                value={user.isban}
                onChange={(value) => setFlag(user._id, "isban", value)}
            />
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
            {user.address || "N/A"}
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm">
            <DocumentLink url={user.aadhaar} />
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm">
            <DocumentLink url={user.pan} />
        </td>
    </tr>
);

export default UserRow;
