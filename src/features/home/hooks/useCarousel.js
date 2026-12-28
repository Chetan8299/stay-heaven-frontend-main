import { useEffect, useRef } from "react";
import { motionAllowed } from "@/features/home/lib/motion";

/**
 * Moves a sideways row by one card. It goes back to the start when contents
 * (a string that names the cards) changes.
 */
export default function useCarousel(contents) {
    const rowRef = useRef(null);

    useEffect(() => {
        if (rowRef.current) rowRef.current.scrollLeft = 0;
    }, [contents]);

    const move = (direction) => {
        const row = rowRef.current;
        if (!row) return;
        const step = row.firstElementChild.getBoundingClientRect().width + 20;
        row.scrollBy({
            left: direction * step,
            behavior: motionAllowed() ? "smooth" : "auto",
        });
    };

    const handleKeys = (e) => {
        const direction = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
        if (!direction) return;
        e.preventDefault();
        move(direction);
    };

    return { rowRef, move, handleKeys };
}
