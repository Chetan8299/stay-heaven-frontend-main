import { post } from "@/shared/services/api";

/** Starts a payment and returns its Razorpay order. */
export const createCheckout = async (checkoutId, { rooms, days, hotelId }) =>
    (await post(`/payment/checkout/${checkoutId}`, { rooms, days, hotelId })).order;

/** Saves the stay's details and returns the Razorpay key. */
export const saveBookingDetails = async (
    checkoutId,
    { guestNames, checkInDate, checkOutDate },
) =>
    (
        await post(`/payment/getkey/${checkoutId}`, {
            guestNames,
            checkInDate,
            checkOutDate,
        })
    ).key;

/** Where Razorpay sends the guest after paying. */
export const getPaymentCallbackUrl = (checkoutId) =>
    `${import.meta.env.VITE_BACKEND_URL}/payment/paymentverification/${checkoutId}`;
