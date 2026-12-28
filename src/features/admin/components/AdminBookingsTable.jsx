import TableHead from "@/shared/components/TableHead";
import { formatAmount, formatDate } from "@/shared/lib/format";

const AdminBookingsTable = ({ orders, onSelect }) => (
    <div className="overflow-x-auto shadow-md rounded-lg  max-md:ml-[-.5rem]">
        <table className="min-w-full divide-y divide-gray-200">
            <TableHead
                headers={[
                    "S.No.",
                    "Order Id",
                    "Hotel Name",
                    "Check-in",
                    "Check-out",
                    "Rooms",
                    "Amount",
                    "Profit",
                    "Details",
                    "Status",
                ]}
                cellClassName="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider"
            />
            <tbody className="bg-white divide-y divide-gray-200">
                {orders.map((order, index) => (
                    <tr key={order._id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {index + 1}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {order._id}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {order.hotel.title}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {formatDate(order.checkin)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {formatDate(order.checkout)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {order.rooms}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            ₹ {formatAmount(order.amount)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            ₹ {formatAmount(order.amount * 0.05)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <button
                                onClick={() => onSelect(order)}
                                className="text-emerald-600 hover:text-emerald-900 transition duration-300"
                            >
                                More
                            </button>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            <span
                                className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full  ${
                                    order.approvalStatus === "confirmed"
                                        ? "bg-green-100 text-green-800"
                                        : order.approvalStatus === "in-progress"
                                          ? "bg-yellow-100 text-yellow-800"
                                          : "bg-red-100 text-red-800"
                                }`}
                            >
                                {order.approvalStatus}
                            </span>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

export default AdminBookingsTable;
