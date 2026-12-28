import { formatDashedDate } from "@/shared/lib/format";

const ReceivedOrderDetails = ({ order, onClose, onOpenHotel }) => (
    <div className="w-[90vw] sm:w-[70vw] lg:w-[40vw] h-[80vh] flex flex-col items-center justify-center bg-white rounded-md relative p-4">
        <div
            className="absolute right-[2%] top-[2%] text-xl font-bold cursor-pointer"
            onClick={onClose}
        >
            X
        </div>
        <img
            className="w-[90%] h-3/5 object-cover rounded-md"
            src={order.hotel.images[0]}
            alt="Booking"
        />
        <h1 className="font-semibold text-center">Hotel Name: {order.hotel.title}</h1>
        <h1 className="font-semibold text-center">Order id: {order._id}</h1>
        <p>Price: {order.amount}</p>
        <p>Order Date: {formatDashedDate(order.createdAt)}</p>
        <p>Rooms: {order.rooms}</p>
        <p className="text-black font-semibold">
            Guests:{" "}
            {order.guests
                ?.map((guest) => guest.firstName + " " + guest.lastName)
                .join(", ")}
        </p>
        <div className="flex gap-2 font-semibold text-center">
            <p>{formatDashedDate(order.checkin)}</p> to{" "}
            <p>{formatDashedDate(order.checkout)}</p>
        </div>
        <p>Payment Order Id: {order.paymentDetails?.razorpay_payment_id}</p>
        <button
            onClick={() => onOpenHotel(order.hotel._id)}
            className="btn bg-green-500 text-white hover:bg-green-700"
        >
            Hotel Details
        </button>
    </div>
);

export default ReceivedOrderDetails;
