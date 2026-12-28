import { useEffect, useRef } from "react";

/** Focuses the close button when a menu opens and closes it on Escape. */
export default function useMenuKeys(isOpen, onClose) {
    const closeRef = useRef(null);
    const onCloseRef = useRef(onClose);
    onCloseRef.current = onClose;

    useEffect(() => {
        if (!isOpen) return;
        const openedFrom = document.activeElement;
        closeRef.current.focus({ preventScroll: true });
        const handleKey = (e) => e.key === "Escape" && onCloseRef.current();
        window.addEventListener("keydown", handleKey);
        return () => {
            window.removeEventListener("keydown", handleKey);
            openedFrom?.focus({ preventScroll: true });
        };
    }, [isOpen]);

    return closeRef;
}
