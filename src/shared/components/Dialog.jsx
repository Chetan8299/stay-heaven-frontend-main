import { useId } from "react";
import { X } from "lucide-react";
import useOverlayKeys from "@/shared/hooks/useOverlayKeys";

/** A box over the page. Escape and the cross close it. */
const Dialog = ({ title, onClose, children }) => {
    const titleId = useId();
    const closeRef = useOverlayKeys(true, onClose);

    return (
        <div className="sh-overlay" data-overlay data-lenis-prevent>
            <div
                className="sh-dialog"
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
            >
                <header>
                    <h2 id={titleId}>{title}</h2>
                    <button
                        type="button"
                        ref={closeRef}
                        className="sh-icon-btn"
                        aria-label="Close"
                        onClick={onClose}
                    >
                        <X strokeWidth={3} />
                    </button>
                </header>
                {children}
            </div>
        </div>
    );
};

export default Dialog;
