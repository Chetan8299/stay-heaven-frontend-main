import CreatedHotelDetails from "./CreatedHotelDetails";
import PastBookingDetails from "./PastBookingDetails";
import ReceivedOrderDetails from "./ReceivedOrderDetails";

const UserDetailsModal = ({ details: { type, item }, onClose, onOpenHotel }) => (
    <div className="w-screen h-full bg-black/60 fixed top-0 left-0 z-10 flex items-center justify-center">
        {type === "receivedOrder" && (
            <ReceivedOrderDetails
                order={item}
                onClose={onClose}
                onOpenHotel={onOpenHotel}
            />
        )}
        {type === "hotel" && (
            <CreatedHotelDetails
                hotel={item}
                onClose={onClose}
                onOpenHotel={onOpenHotel}
            />
        )}
        {type === "pastBooking" && (
            <PastBookingDetails booking={item} onClose={onClose} />
        )}
    </div>
);

export default UserDetailsModal;
