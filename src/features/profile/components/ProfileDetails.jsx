import { Pencil } from "lucide-react";
import { Link } from "react-router-dom";

const ProfileDetails = ({ details, startEditing }) => (
    <>
        <dl>
            <dt>Full name</dt>
            <dd>{details.fullName}</dd>
            <dt>Username</dt>
            <dd>{details.username}</dd>
            <dt>Email</dt>
            <dd>{details.email}</dd>
            <dt>Phone number</dt>
            <dd>{details.phoneNumber}</dd>
        </dl>
        <div className="sh-actions">
            <button type="button" className="sh-btn" onClick={startEditing}>
                <Pencil size={20} strokeWidth={3} /> Edit profile
            </button>
            <Link to="/previousBookings" className="sh-btn sh-btn-pink">
                See your bookings
            </Link>
        </div>
    </>
);

export default ProfileDetails;
