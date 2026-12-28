import { Link } from "react-router-dom";
import StayPhoto from "@/features/hotels/components/StayPhoto";
import Dialog from "@/shared/components/Dialog";

const HotelDialog = ({ hotel, onClose }) => (
    <Dialog title={hotel.title} onClose={onClose}>
        <StayPhoto src={hotel.images?.[0]} />
        <p className="mb-5">{hotel.description}</p>
        <dl className="sh-facts">
            <dt>Hotel ID</dt>
            <dd>{hotel._id}</dd>
        </dl>
        <Link to={`/hotel/${hotel._id}`} className="sh-btn">
            View hotel
        </Link>
    </Dialog>
);

export default HotelDialog;
