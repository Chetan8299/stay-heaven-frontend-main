import { Link } from "react-router-dom";
import { MANGO } from "@/shared/art/shapes";
import { paymentArt } from "@/shared/art/steps";
import MessagePage from "@/shared/components/MessagePage";

const PaymentFailed = () => (
    <MessagePage
        title="Payment failed"
        text="Your stay isn't booked. Please try again later."
        color={MANGO}
        art={paymentArt}
    >
        <Link to="/search" className="sh-btn">
            Find a stay
        </Link>
        <Link to="/" className="sh-btn sh-btn-white">
            Back to the lobby
        </Link>
    </MessagePage>
);

export default PaymentFailed;
