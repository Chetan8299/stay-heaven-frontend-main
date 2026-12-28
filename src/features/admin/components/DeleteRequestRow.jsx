import { Link } from "react-router-dom";
import cross from "@/shared/assets/cross.png";
import tick from "@/shared/assets/tick.png";
import { formatAmount } from "@/shared/lib/format";

const DeleteRequestRow = ({
    index,
    hotel,
    approveDelete,
    rejectDelete,
    onShowReason,
}) => (
    <tr className="hover:bg-emerald-50 transition-colors duration-300">
        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 sm:pl-6">
            {index + 1}
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
            {hotel.title}
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
            {hotel.owner.username}
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
            ₹ {formatAmount(hotel.price)}
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
            <button
                onClick={() => onShowReason(hotel.deleteReason)}
                className="px-4 py-2 bg-amber-100 text-amber-800 rounded-md hover:bg-amber-200 transition-colors duration-300"
            >
                More
            </button>
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
            {hotel.city}
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
            {hotel.state}
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
            <div className="flex justify-center gap-3">
                <img
                    src={tick}
                    alt="approve"
                    className="w-6 h-6 cursor-pointer hover:scale-110 transition-transform"
                    onClick={() => approveDelete(hotel._id)}
                />
                <img
                    src={cross}
                    alt="reject"
                    className="w-6 h-6 cursor-pointer hover:scale-110 transition-transform"
                    onClick={() => rejectDelete(hotel._id)}
                />
            </div>
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
            <Link target="_blank" to={`${hotel.pdf}`} className="inline-block">
                <button className="px-4 py-2 bg-amber-100 text-amber-800 rounded-md hover:bg-amber-200 transition-colors duration-300">
                    Document
                </button>
            </Link>
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
            <Link to={`/hotel/${hotel._id}`}>
                <button className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-md hover:bg-emerald-200 transition-colors duration-300">
                    More
                </button>
            </Link>
        </td>
    </tr>
);

export default DeleteRequestRow;
