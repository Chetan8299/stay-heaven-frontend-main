import { Link } from "react-router-dom";
import { SKY } from "@/shared/art/shapes";
import { keyArt } from "@/shared/art/steps";
import MessagePage from "@/shared/components/MessagePage";

const PaymentSuccess = () => (
    <MessagePage
        title="Payment received"
        text="Thank you. Your booking is with the host, and your ticket updates when they confirm."
        color={SKY}
        art={keyArt}
    >
        <Link to="/previousBookings" className="sh-btn">
            See your bookings
        </Link>
        <Link to="/" className="sh-btn sh-btn-white">
            Back to the lobby
        </Link>
    </MessagePage>
);

export default PaymentSuccess;
