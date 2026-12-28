import { useState } from "react";
import usePop from "./usePop";

const FEE = 0.05; // the backend takes the same share of each order

export default function useHostEarnings() {
    const [rooms, setRooms] = useState(12);
    const [price, setPrice] = useState(2800);
    const [nights, setNights] = useState(16);

    const gross = rooms * price * nights;
    const fee = Math.round(gross * FEE);

    return {
        rooms,
        setRooms,
        price,
        setPrice,
        nights,
        setNights,
        gross,
        fee,
        share: gross - fee,
        towerRef: usePop(rooms, { scaleY: 0.94, svgOrigin: "260 700" }, (tower) =>
            tower.querySelector('[data-part="building"]'),
        ),
    };
}
