import cross from "@/shared/assets/cross.png";
import tick from "@/shared/assets/tick.png";
import { formatAmount, formatDate } from "@/shared/lib/format";

const OrderRequestRow = ({ index, order, approveOrder }) => (
    <tr className="hover:bg-emerald-50 transition-colors duration-300">
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
            {index + 1}
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
            <span className="font-mono">{order._id}</span>
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-amber-800">
            {order.hotel.title}
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
            {formatDate(order.checkin)}
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
            {formatDate(order.checkout)}
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
            {order.rooms}
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-emerald-700">
            ₹ {formatAmount(order.amount - 0.05 * order.amount)}
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
            <div className="flex justify-center gap-3">
                <img
                    src={tick}
                    alt="approve"
                    className="w-6 h-6 cursor-pointer hover:scale-110 transition-transform duration-300"
                    onClick={() => approveOrder(order._id, "confirmed")}
                />
                <img
                    src={cross}
                    alt="reject"
                    className="w-6 h-6 cursor-pointer hover:scale-110 transition-transform duration-300"
                    onClick={() => approveOrder(order._id, "cancelled")}
                />
            </div>
        </td>
    </tr>
);

export default OrderRequestRow;
