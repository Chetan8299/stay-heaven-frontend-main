import { Link } from "react-router-dom";
import TableHead from "@/shared/components/TableHead";
import { formatAmount } from "@/shared/lib/format";

const AdminHotelsTable = ({ hotels, onApprovalChange }) => (
    <div className="overflow-x-auto shadow-lg rounded-lg bg-white">
        <table className="min-w-full divide-y divide-gray-200">
            <TableHead
                headers={[
                    "S.No.",
                    "Hotel Name",
                    "Owner",
                    "Price",
                    "Revenue",
                    "City",
                    "State",
                    "Document",
                    "Status",
                    "Details",
                ]}
            />
            <tbody className="bg-white divide-y divide-gray-200">
                {hotels.map((hotel, index) => (
                    <tr
                        key={hotel._id}
                        className="hover:bg-emerald-50 transition-colors duration-300"
                    >
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {index + 1}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {hotel.title}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {hotel.owner?.username}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            ₹ {formatAmount(hotel.price)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            ₹ {formatAmount(hotel.revenue)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {hotel.city}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {hotel.state}
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                            <Link target="_blank" to={`${hotel.pdf}`}>
                                <button className="px-3 py-1 bg-zinc-200 rounded-md hover:bg-zinc-300 transition-colors">
                                    Document
                                </button>
                            </Link>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            <select
                                className="block w-fit py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm"
                                value={hotel.approvalStatus}
                                onChange={(e) =>
                                    onApprovalChange(hotel._id, e.target.value)
                                }
                            >
                                {hotel.approvalStatus === "pending" && (
                                    <option value="pending" disabled>
                                        Pending
                                    </option>
                                )}
                                <option value="approved">Approved</option>
                                <option value="rejected">Rejected</option>
                            </select>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <Link to={`/hotel/${hotel._id}`}>
                                <button className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded-md hover:bg-emerald-200 transition-colors duration-300">
                                    More
                                </button>
                            </Link>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

export default AdminHotelsTable;
