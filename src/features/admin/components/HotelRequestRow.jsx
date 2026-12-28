import { Check, X } from "lucide-react";
import { Link } from "react-router-dom";
import { formatAmount } from "@/shared/lib/format";

const HotelRequestRow = ({ index, hotel, approveHotel }) => (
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
            {hotel.city}
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm">
            <div className="flex gap-3">
                <button
                    onClick={() => approveHotel(hotel._id, "approved")}
                    className="p-1.5 text-white bg-emerald-500 rounded-full hover:bg-emerald-600 transition-colors"
                    aria-label="Approve"
                >
                    <Check className="w-4 h-4" />
                </button>

                <button
                    onClick={() => approveHotel(hotel._id, "rejected")}
                    className="p-1.5 text-white bg-red-500 rounded-full hover:bg-red-600 transition-colors"
                    aria-label="Reject"
                >
                    <X className="w-4 h-4" />
                </button>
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

export default HotelRequestRow;
