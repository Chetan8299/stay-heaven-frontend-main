import { Link } from "react-router-dom";
import StayPhoto from "@/features/hotels/components/StayPhoto";
import Dialog from "@/shared/components/Dialog";
import { formatAmount, formatDay } from "@/shared/lib/format";

/** Everything about one booking. Only admins see the payment IDs. */
const OrderDetailsDialog = ({ order, showPayment, onClose }) => {
    const { hotel, customer, guests = [], paymentDetails } = order;
    const facts = [
        ["Customer", customer?.username],
        ["Guests", guests.map((g) => `${g.firstName} ${g.lastName}`).join(", ")],
        ["Check-in", formatDay(order.checkin)],
        ["Check-out", formatDay(order.checkout)],
        ["Rooms", order.rooms],
        ["Paid", `₹${formatAmount(order.amount)}`],
        ["Booked", formatDay(order.createdAt)],
        ["Order ID", order._id],
        ...(showPayment
            ? [
                  ["Payment ID", paymentDetails?.razorpay_payment_id],
                  ["Razorpay order", paymentDetails?.razorpay_order_id],
              ]
            : []),
    ].filter(([, value]) => value);

    return (
        <Dialog title={hotel.title} onClose={onClose}>
            <StayPhoto src={hotel.images?.[0]} />
            <dl className="sh-facts">
                {facts.map(([label, value]) => [
                    <dt key={label}>{label}</dt>,
                    <dd key={`${label}-value`}>{value}</dd>,
                ])}
            </dl>
            <Link to={`/hotel/${hotel._id}`} className="sh-btn">
                View hotel
            </Link>
        </Dialog>
    );
};

export default OrderDetailsDialog;
