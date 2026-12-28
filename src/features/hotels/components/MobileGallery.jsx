import { ChevronLeft, ChevronRight } from "lucide-react";

const MobileGallery = ({
    currentImageIndex,
    images,
    prevImage,
    nextImage,
    setIsPaused,
    onOpen,
    setCurrentImageIndex,
}) => (
    <div
        className="relative w-full aspect-video max-h-[300px] overflow-hidden rounded-lg"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
    >
        <div
            className="relative w-full h-full cursor-pointer"
            onClick={() => onOpen(currentImageIndex)}
        >
            <img
                src={images[currentImageIndex]}
                alt={`Gallery ${currentImageIndex + 1}`}
                className="absolute inset-0 w-full h-full object-cover transition-all duration-500"
            />

            {images.length > 1 && (
                <>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            prevImage();
                        }}
                        className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 p-2 rounded-full text-white hover:bg-black/70 transition-colors"
                    >
                        <ChevronLeft size={24} />
                    </button>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            nextImage();
                        }}
                        className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 p-2 rounded-full text-white hover:bg-black/70 transition-colors"
                    >
                        <ChevronRight size={24} />
                    </button>

                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                        {images?.map((_, index) => (
                            <button
                                key={index}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setCurrentImageIndex(index);
                                }}
                                className={`w-2 h-2 rounded-full transition-colors ${
                                    currentImageIndex === index
                                        ? "bg-white"
                                        : "bg-white/50"
                                }`}
                            />
                        ))}
                    </div>
                </>
            )}
        </div>
    </div>
);

export default MobileGallery;
