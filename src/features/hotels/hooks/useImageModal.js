import { useEffect, useState } from "react";

/** Which image the full-size view shows. The page can't scroll behind it. */
export default function useImageModal(imageCount, initialIndex) {
    const [currentIndex, setCurrentIndex] = useState(initialIndex);

    useEffect(() => {
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "unset";
        };
    }, []);

    return {
        currentIndex,
        setCurrentIndex,
        handleNext: () => setCurrentIndex((prev) => (prev + 1) % imageCount),
        handlePrev: () =>
            setCurrentIndex((prev) => (prev - 1 + imageCount) % imageCount),
    };
}
