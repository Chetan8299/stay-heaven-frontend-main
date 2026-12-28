import { useEffect, useState } from "react";
import useWindowWidth from "@/shared/hooks/useWindowWidth";

const SLIDE_MS = 3000;

/** Slides through the images on phones and opens them full size. */
export default function useImageGallery(images) {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [openedIndex, setOpenedIndex] = useState(null);
    const isMobile = useWindowWidth() < 768;
    const isModalOpen = openedIndex !== null;
    const count = images.length;

    const move = (step) =>
        setCurrentImageIndex((prev) => (prev + step + count) % count);

    useEffect(() => {
        if (!isMobile || isPaused || count <= 1 || isModalOpen) return;
        const interval = setInterval(
            () => setCurrentImageIndex((prev) => (prev + 1) % count),
            SLIDE_MS,
        );
        return () => clearInterval(interval);
    }, [isMobile, isPaused, count, isModalOpen]);

    return {
        isMobile,
        currentImageIndex,
        setCurrentImageIndex,
        nextImage: () => move(1),
        prevImage: () => move(-1),
        setIsPaused,
        isModalOpen,
        openedIndex,
        handleImageClick: setOpenedIndex,
        closeModal: () => setOpenedIndex(null),
    };
}
