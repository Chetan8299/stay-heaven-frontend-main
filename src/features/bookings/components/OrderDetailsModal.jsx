import { Link } from "react-router-dom";
import { formatDate } from "@/shared/lib/format";

const OrderDetailsModal = ({ order, showCustomer, onClose }) => (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
        <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto">
            <div className="relative">
                <img
                    src={order.hotel.images[0]}
                    alt={order.hotel.title}
                    className="w-full h-48 object-cover rounded-t-lg"
                />
                <button
                    className="absolute top-2 right-2 bg-white rounded-full p-2 text-gray-600 hover:text-gray-800"
                    onClick={onClose}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                        />
                    </svg>
                </button>
            </div>
            <div className="p-6 space-y-4">
                <h2 className="text-2xl font-bold text-gray-800">
                    {order.hotel.title}
                </h2>
                {showCustomer && (
                    <p className="text-gray-600">
                        Customer:{" "}
                        <span className="font-semibold">{order.customer.username}</span>
                    </p>
                )}
                <p className="text-gray-600">
                    Guests:{" "}
                    <span className="font-semibold">
                        {order.guests
                            ?.map((guest) => `${guest.firstName} ${guest.lastName}`)
                            .join(", ")}
                    </span>
                </p>
                <p className="text-gray-600">
                    Order Date:{" "}
                    <span className="font-semibold">{formatDate(order.createdAt)}</span>
                </p>
                {showCustomer && (
                    <>
                        <p className="text-gray-600">
                            Payment ID:{" "}
                            <span className="font-semibold">
                                {order.paymentDetails?.razorpay_payment_id}
                            </span>
                        </p>
                        <p className="text-gray-600">
                            Razorpay Order ID:{" "}
                            <span className="font-semibold">
                                {order.paymentDetails?.razorpay_order_id}
                            </span>
                        </p>
                    </>
                )}
                <Link
                    to={`/hotel/${order.hotel._id}`}
                    className="block w-full bg-emerald-500 text-white text-center py-2 px-4 rounded-md hover:bg-emerald-600 transition duration-300"
                >
                    Hotel Details
                </Link>
            </div>
        </div>
    </div>
);

export default OrderDetailsModal;
