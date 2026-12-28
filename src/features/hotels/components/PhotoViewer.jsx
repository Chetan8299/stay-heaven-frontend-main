import { ArrowLeft, ArrowRight, X } from "lucide-react";
import usePhotoViewer from "@/features/hotels/hooks/usePhotoViewer";
import useOverlayKeys from "@/shared/hooks/useOverlayKeys";

const PhotoViewer = ({ images, initialIndex, onClose }) => {
    const { currentIndex, setCurrentIndex, showNext, showPrevious } = usePhotoViewer(
        images.length,
        initialIndex,
    );
    const closeRef = useOverlayKeys(true, onClose);

    return (
        <div
            className="sh-viewer"
            role="dialog"
            aria-modal="true"
            aria-label="Photos"
            data-overlay
            data-lenis-prevent
        >
            <button
                type="button"
                ref={closeRef}
                className="sh-icon-btn"
                aria-label="Close photos"
                onClick={onClose}
            >
                <X strokeWidth={3} />
            </button>
            <img
                src={images[currentIndex]}
                alt={`Photo ${currentIndex + 1} of ${images.length}`}
            />
            {images.length > 1 && (
                <div className="sh-viewer-bar">
                    <button
                        type="button"
                        className="sh-icon-btn"
                        aria-label="Previous photo"
                        onClick={showPrevious}
                    >
                        <ArrowLeft strokeWidth={3} />
                    </button>
                    <div>
                        {images.map((src, index) => (
                            <button
                                type="button"
                                key={src}
                                aria-label={`Photo ${index + 1}`}
                                aria-current={index === currentIndex}
                                onClick={() => setCurrentIndex(index)}
                            >
                                <img src={src} alt="" />
                            </button>
                        ))}
                    </div>
                    <button
                        type="button"
                        className="sh-icon-btn"
                        aria-label="Next photo"
                        onClick={showNext}
                    >
                        <ArrowRight strokeWidth={3} />
                    </button>
                </div>
            )}
        </div>
    );
};

export default PhotoViewer;
