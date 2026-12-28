import { useState } from "react";
import usePop from "./usePop";

export default function useSplitBill() {
    const [friends, setFriends] = useState(5);
    const [nights, setNights] = useState(3);
    const [price, setPrice] = useState(3200);

    const rooms = Math.ceil(friends / 2);
    const total = rooms * nights * price;

    return {
        friends,
        setFriends,
        nights,
        setNights,
        price,
        setPrice,
        rooms,
        total,
        each: Math.ceil(total / friends),
        // How many friends sleep in each room: two, and one in the last if odd.
        beds: Array.from({ length: rooms }, (_, room) =>
            Math.min(2, friends - room * 2),
        ),
        bedsRef: usePop(
            friends,
            { scale: 0.7, rotation: -6 },
            (beds) => beds.lastElementChild,
        ),
    };
}
