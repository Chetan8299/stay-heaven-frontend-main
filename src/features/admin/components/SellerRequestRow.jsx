import { Link } from "react-router-dom";
import TruncatedCell from "@/features/admin/components/TruncatedCell";
import cross from "@/shared/assets/cross.png";
import tick from "@/shared/assets/tick.png";

const SellerRequestRow = ({ index, user, approveSeller, rejectSeller }) => (
    <tr className="hover:bg-amber-50 transition-colors duration-200">
        <td className="py-4 px-4 text-center text-xs font-medium text-gray-700">
            {index + 1}
        </td>
        <td className="flex items-center gap-3 py-8 px-4 text-center">
            <div className="avatar">
                <div className="mask mask-squircle h-12 w-12">
                    <img src={user.avatar} alt="Avatar" className="rounded-full" />
                </div>
            </div>
            <TruncatedCell text={user.username} maxLength={15} />
        </td>
        <td className="py-4 px-4 text-center">
            <TruncatedCell text={user.email} maxLength={20} />
        </td>
        <td className="py-4 px-4 text-center">
            <TruncatedCell text={user.fullName} maxLength={20} />
        </td>
        <td className="py-4 px-4 text-center text-gray-700">
            <TruncatedCell text={user.phoneNumber} maxLength={8} />
        </td>
        <td className="py-4 px-4 text-center">
            <TruncatedCell text={user.address || "N/A"} maxLength={30} />
        </td>
        <td className="py-4 px-4 text-center">
            <Link target="_blank" to={`${user.aadhaar}`}>
                <button className="px-3 py-1 bg-brown-100 text-brown-700 rounded-md hover:bg-brown-200 transition-all duration-200 ease-in-out">
                    Document
                </button>
            </Link>
        </td>
        <td className="py-4 px-4 text-center">
            <Link target="_blank" to={`${user.pan}`}>
                <button className="px-3 py-1 bg-brown-100 text-brown-700 rounded-md hover:bg-brown-200 transition-all duration-200 ease-in-out">
                    Document
                </button>
            </Link>
        </td>
        <td className="py-4 px-4 text-center">
            <div className="flex justify-center gap-2">
                <img
                    src={tick}
                    alt="approve"
                    className="w-6 h-6 cursor-pointer hover:scale-105 transition-transform"
                    onClick={() => approveSeller(user._id)}
                />
                <img
                    src={cross}
                    alt="reject"
                    className="w-6 h-6 cursor-pointer hover:scale-105 transition-transform"
                    onClick={() => rejectSeller(user._id)}
                />
            </div>
        </td>
    </tr>
);

export default SellerRequestRow;
