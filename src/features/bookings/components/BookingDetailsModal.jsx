import { X } from "lucide-react";
import { Link } from "react-router-dom";
import { formatDashedDate } from "@/shared/lib/format";

const BookingDetailsModal = ({ booking, onClose, onOpenHotel }) => (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="mt-12  bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-2xl relative animate-fade-in">
            {/* Close Button */}
            <button
                onClick={onClose}
                className="absolute right-4 top-4 z-10 p-1 rounded-full bg-white/80 hover:bg-white transition-colors duration-200"
            >
                <X className="h-5 w-5 text-gray-600" />
            </button>

            {/* Image Section */}
            <div className="relative w-full h-[300px] sm:h-[400px]">
                <img
                    src={booking.hotel.images[0]}
                    alt="Hotel"
                    onClick={() => onOpenHotel(booking.hotel._id)}
                    className="w-full h-full object-cover cursor-pointer hover:opacity-95 transition-opacity duration-200"
                />
            </div>

            {/* Content Section */}
            <div className="p-6 space-y-4">
                {/* Description */}
                <h2 className="text-xl font-semibold text-gray-800 leading-tight">
                    {booking.hotel.description}
                </h2>

                {/* Guest Information */}
                <div className="space-y-3 text-gray-600">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                        <span className="font-medium">Guests:</span>
                        <span>
                            {booking.guests
                                ?.map((guest) => guest.firstName + " " + guest.lastName)
                                .join(", ")}
                        </span>
                    </div>

                    {/* Date Information */}
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                        <span className="font-medium">Date:</span>
                        <span>
                            {formatDashedDate(booking.checkin)} to{" "}
                            {formatDashedDate(booking.checkout)}
                        </span>
                    </div>

                    {/* Price Information */}
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                        <span className="font-medium">Total:</span>
                        <span className="text-green-600 font-semibold">
                            ₹{booking.amount.toLocaleString()}
                        </span>
                    </div>
                </div>

                {/* Action Button */}
                <div className="pt-4">
                    <Link to={`/hotel/${booking.hotel._id}`}>
                        <button className="w-full sm:w-auto px-6 py-2.5 bg-green-500 hover:bg-green-600 text-white font-medium rounded-lg transition-colors duration-200 focus:ring-2 focus:ring-green-500 focus:ring-offset-2">
                            View Details
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    </div>
);

export default BookingDetailsModal;
