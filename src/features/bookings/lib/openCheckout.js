import {
    createCheckout,
    getPaymentCallbackUrl,
    saveBookingDetails,
} from "@/features/bookings/services/bookingService";

const ID_CHARACTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

function generateUniqueId() {
    const values = crypto.getRandomValues(new Uint8Array(20));
    return Array.from(values, (v) => ID_CHARACTERS[v % ID_CHARACTERS.length]).join("");
}

/** Starts a payment for a stay and opens the Razorpay window. */
export default async function openCheckout({
    user,
    hotelId,
    rooms,
    days,
    guestNames,
    checkInDate,
    checkOutDate,
}) {
    const uniqueId = generateUniqueId();
    const order = await createCheckout(uniqueId, { rooms, days, hotelId });
    const key = await saveBookingDetails(uniqueId, {
        guestNames,
        checkInDate,
        checkOutDate,
    });

    new window.Razorpay({
        key,
        amount: order.amount,
        currency: "INR",
        name: "Stay Heaven",
        image: "https://res.cloudinary.com/djsdjtkyu/image/upload/v1725702771/cuktnsvqx7fstqfsxb4p.png",
        order_id: order.id,
        callback_url: getPaymentCallbackUrl(uniqueId),
        prefill: {
            name: user.fullName,
            email: user.email,
            contact: user.phoneNumber,
        },
        theme: { color: "#4CAF50" },
    }).open();
}
