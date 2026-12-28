import { formatDashedDate } from "@/shared/lib/format";

const PastBookingDetails = ({ booking, onClose }) => (
    <div className="w-[90vw] sm:w-[70vw] lg:w-[40vw] h-[80vh] flex flex-col items-center justify-center bg-white rounded-md relative p-4">
        <div
            className="absolute right-[2%] top-[2%] text-xl font-bold cursor-pointer"
            onClick={onClose}
        >
            X
        </div>
        <img
            className="w-[90%] h-3/5 object-cover rounded-md"
            src={booking.hotel.images[0]}
            alt="Booking"
        />
        <h1 className="text-center text-2xl font-bold text-green-500">
            {booking.hotel.title}
        </h1>
        <p className="text-center text-black font-semibold">
            {booking.hotel.description}
        </p>
        <div className="flex gap-2 font-semibold text-center">
            <p>{formatDashedDate(booking.checkin)}</p> to{" "}
            <p>{formatDashedDate(booking.checkout)}</p>
        </div>
        <p className="font-semibold">Total: ₹{booking.amount}</p>
    </div>
);

export default PastBookingDetails;
