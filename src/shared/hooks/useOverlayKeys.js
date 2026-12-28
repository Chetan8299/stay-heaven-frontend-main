import { useEffect, useRef } from "react";

const FOCUSABLE = "a[href], button:not(:disabled), input, select, textarea";

/** Keeps Tab inside the box: past its last element comes the first again. */
function wrapTab(e, box) {
    const elements = [...box.querySelectorAll(FOCUSABLE)].filter(
        (element) => element.tabIndex >= 0 && element.getClientRects().length,
    );
    const [from, to] = e.shiftKey
        ? [elements[0], elements.at(-1)]
        : [elements.at(-1), elements[0]];
    if (document.activeElement !== from) return;
    e.preventDefault();
    to.focus();
}

/**
 * For menus and dialogs: focuses the close button on opening, closes on Escape
 * and keeps Tab inside. Focus returns to where it was. Returns the ref for the
 * close button, whose parent with data-overlay is the menu or dialog.
 */
export default function useOverlayKeys(isOpen, onClose) {
    const closeRef = useRef(null);
    const onCloseRef = useRef(onClose);
    onCloseRef.current = onClose;

    useEffect(() => {
        if (!isOpen) return;
        const openedFrom = document.activeElement;
        closeRef.current.focus({ preventScroll: true });
        const handleKey = (e) => {
            // A date picker inside handles its own Escape first.
            if (e.defaultPrevented) return;
            if (e.key === "Escape") onCloseRef.current();
            if (e.key === "Tab") wrapTab(e, closeRef.current.closest("[data-overlay]"));
        };
        window.addEventListener("keydown", handleKey);
        return () => {
            window.removeEventListener("keydown", handleKey);
            openedFrom?.focus({ preventScroll: true });
        };
    }, [isOpen]);

    return closeRef;
}
