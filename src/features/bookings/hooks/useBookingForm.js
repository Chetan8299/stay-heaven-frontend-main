import { useState } from "react";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import openCheckout from "@/features/bookings/lib/openCheckout";
import useAction from "@/shared/hooks/useAction";

const DAY_MS = 24 * 60 * 60 * 1000;
const EMPTY_FORM = { checkInDate: null, checkOutDate: null, guestNames: [{}] };

const countDays = (from, to) => Math.max(1, Math.ceil(Math.abs(to - from) / DAY_MS));

/** Returns what is wrong with the form, or null. */
function findProblem({ checkInDate, checkOutDate, guestNames }) {
    const required = "Please fill all the required fields";
    if (!checkInDate || !checkOutDate) return required;
    for (const { firstName, lastName, phoneNumber } of guestNames) {
        if (!firstName || !lastName || !phoneNumber) return required;
        if (!/^\d{10}$/.test(phoneNumber))
            return "Phone number should be 10 digits and contain only numbers";
    }
    return null;
}

/** The "Reserve" dialog for a hotel: guests, dates, price and payment. */
export default function useBookingForm(hotel) {
    const user = useSelector((state) => state.user.userData);
    const [showPopup, setShowPopup] = useState(false);
    const [form, setForm] = useState(EMPTY_FORM);
    const run = useAction();

    const { checkInDate, checkOutDate, guestNames } = form;
    const change = (changes) => setForm((prev) => ({ ...prev, ...changes }));

    const rooms = Math.ceil(guestNames.length / hotel.maxGuests);
    const hasDates = checkInDate && checkOutDate;
    const days = hasDates ? countDays(checkInDate, checkOutDate) : 0;
    const amount = rooms * hotel.price * days;

    const handlePay = async (e) => {
        e.preventDefault();
        const problem = findProblem(form);
        if (problem) {
            toast.error(problem);
            return;
        }
        setShowPopup(false);
        await run(() =>
            openCheckout({ user, hotelId: hotel._id, rooms, days, ...form }),
        );
    };

    return {
        showPopup,
        guestNames,
        checkInDate,
        checkOutDate,
        rooms,
        days,
        amount,
        setCheckInDate: (date) =>
            change({
                checkInDate: date,
                checkOutDate: checkOutDate < date ? null : checkOutDate,
            }),
        setCheckOutDate: (date) => change({ checkOutDate: date }),
        handleAddGuest: () => change({ guestNames: [...guestNames, {}] }),
        handleRemoveGuest: (index) =>
            change({ guestNames: guestNames.filter((_, i) => i !== index) }),
        handleGuestNameChange: (index, name, value) =>
            change({
                guestNames: guestNames.map((guest, i) =>
                    i === index ? { ...guest, [name]: value } : guest,
                ),
            }),
        handleBookClick: () => {
            if (hotel.owner === user._id) toast.error("You can't book your own hotel");
            else setShowPopup(true);
        },
        handlePopupClose: () => {
            setShowPopup(false);
            setForm(EMPTY_FORM);
        },
        handlePay,
    };
}
