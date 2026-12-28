import { useCallback, useEffect, useState } from "react";

/** Which photo the full-size view shows. The arrow keys move through them. */
export default function usePhotoViewer(count, initialIndex) {
    const [currentIndex, setCurrentIndex] = useState(initialIndex);
    const move = useCallback(
        (step) => setCurrentIndex((index) => (index + step + count) % count),
        [count],
    );

    useEffect(() => {
        const handleKey = (e) => {
            if (e.key === "ArrowRight") move(1);
            if (e.key === "ArrowLeft") move(-1);
        };
        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, [move]);

    return {
        currentIndex,
        setCurrentIndex,
        showNext: () => move(1),
        showPrevious: () => move(-1),
    };
}
