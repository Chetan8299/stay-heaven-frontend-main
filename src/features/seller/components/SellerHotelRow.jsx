import { Link } from "react-router-dom";
import { formatAmount } from "@/shared/lib/format";

const SellerHotelRow = ({ index, hotel, onEdit, onUndoDelete, onDelete }) => (
    <tr className="hover:bg-emerald-200 transition duration-300 ease-in-out">
        <td className="py-4 text-center font-medium ">{index + 1}</td>
        <td className="py-4 text-center text-brown-700">{hotel.title}</td>
        <td className="py-4 text-center text-brown-700">
            ₹{formatAmount(hotel.price)}
        </td>
        <td className="py-4 text-center text-brown-700">{hotel.city}</td>
        <td className="py-4 text-center text-brown-700">{hotel.state}</td>
        <td className="py-4 text-center text-brown-700">
            {formatAmount(hotel.revenue)}
        </td>
        <td className="py-4 text-center">
            <button
                onClick={() => onEdit(hotel)}
                className="px-3 py-1 bg-emerald-300 rounded-md  font-medium hover:bg-emerald-400 hover:scale-105 transition transform duration-200"
            >
                Edit
            </button>
        </td>
        <td className="py-4 text-center">
            <Link target="_blank" to={`${hotel.pdf}`}>
                <button className="px-3 py-1 bg-brown-200  rounded-md font-medium hover:bg-brown-300 hover:scale-105 transition transform duration-200">
                    Document
                </button>
            </Link>
        </td>
        <td className="py-4 text-center">
            {hotel.approvalStatus === "approved" ? (
                <button className="px-3 py-1 bg-emerald-500 text-white rounded-md font-medium hover:bg-emerald-600 hover:scale-105 transition transform duration-200">
                    Approved
                </button>
            ) : hotel.approvalStatus === "pending" ? (
                <button className="px-3 py-1 bg-yellow-400  rounded-md font-medium hover:bg-yellow-500 hover:scale-105 transition transform duration-200">
                    Pending
                </button>
            ) : (
                <button className="px-3 py-1 bg-red-400 text-white rounded-md font-medium hover:bg-red-500 hover:scale-105 transition transform duration-200">
                    Rejected
                </button>
            )}
        </td>
        <td className="py-4 text-center">
            {hotel.deleted ? (
                <button
                    onClick={() => onUndoDelete(hotel._id)}
                    className="px-3 py-1 bg-yellow-500  rounded-md font-medium hover:bg-yellow-600 hover:scale-105 transition transform duration-200"
                >
                    Undo Delete Request
                </button>
            ) : (
                <button
                    onClick={() => onDelete(hotel._id)}
                    className="px-3 py-1 bg-red-500 text-white rounded-md font-medium hover:bg-red-600 hover:scale-105 transition transform duration-200"
                >
                    Delete Hotel
                </button>
            )}
        </td>
    </tr>
);

export default SellerHotelRow;
