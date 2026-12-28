const DAY_MS = 24 * 60 * 60 * 1000;

function parseDate(value) {
    const [day, month, year] = value.split("/").map(Number);
    return new Date(year, month - 1, day);
}

/** Turns a call_from_chatbot event into the details openCheckout needs. */
export default function toCheckout(booking) {
    const checkInDate = parseDate(booking.checkindate);
    const checkOutDate = parseDate(booking.checkoutdate);
    return {
        hotelId: booking.id,
        rooms: booking.rooms,
        days: Math.max(1, Math.round((checkOutDate - checkInDate) / DAY_MS)),
        checkInDate,
        checkOutDate,
        // The booking pages show guests by first and last name.
        guestNames: booking.guestdetails.map(({ name, phoneNumber }) => {
            const [firstName, ...rest] = name.trim().split(/\s+/);
            return { firstName, lastName: rest.join(" "), phoneNumber };
        }),
    };
}
