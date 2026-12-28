import useImageModal from "@/features/hotels/hooks/useImageModal";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const ImageModal = ({ images, initialIndex, onClose }) => {
    const { currentIndex, handlePrev, handleNext, setCurrentIndex } = useImageModal(
        images.length,
        initialIndex,
    );

    return (
        <div className="fixed overflow-hidden inset-0 z-50 bg-black/80">
            <div className="relative w-full h-full flex flex-col">
                {/* Close button */}
                <button
                    onClick={onClose}
                    className="absolute right-4 top-4 max-md:top-24 z-50 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
                >
                    <X size={24} />
                </button>

                {/* Main image container */}
                <div className="flex-1 relative flex items-center justify-center">
                    <div className="relative w-full h-full flex items-center justify-center p-4">
                        <img
                            src={images[currentIndex]}
                            alt={`Full size ${currentIndex + 1}`}
                            className="max-h-[50vh] w-auto max-w-[95vw] object-contain"
                        />
                    </div>

                    {images.length > 1 && (
                        <>
                            <button
                                onClick={handlePrev}
                                className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
                            >
                                <ChevronLeft size={32} />
                            </button>
                            <button
                                onClick={handleNext}
                                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
                            >
                                <ChevronRight size={32} />
                            </button>
                        </>
                    )}
                </div>

                {/* Thumbnails */}
                <div className="w-full p-4 bg-black/50">
                    <div className="max-w-screen-xl mx-auto">
                        <div className="flex justify-center gap-2 overflow-x-auto pb-2">
                            {images?.map((img, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentIndex(index)}
                                    className={`relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden transition-all
                        ${currentIndex === index ? "ring-2 ring-white" : "opacity-50 hover:opacity-100"}`}
                                >
                                    <img
                                        src={img}
                                        alt={`Thumbnail ${index + 1}`}
                                        className="w-full h-full object-cover"
                                    />
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ImageModal;
