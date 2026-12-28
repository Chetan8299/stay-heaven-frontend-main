import useImageGallery from "@/features/hotels/hooks/useImageGallery";
import DesktopGallery from "./DesktopGallery";
import ImageModal from "./ImageModal";
import MobileGallery from "./MobileGallery";

const ImageGallery = ({ images = [] }) => {
    const safeImages = images.filter(Boolean);
    const {
        isMobile,
        currentImageIndex,
        setCurrentImageIndex,
        nextImage,
        prevImage,
        setIsPaused,
        isModalOpen,
        openedIndex,
        handleImageClick,
        closeModal,
    } = useImageGallery(safeImages);

    return (
        <>
            {isMobile ? (
                <MobileGallery
                    images={safeImages}
                    currentImageIndex={currentImageIndex}
                    setCurrentImageIndex={setCurrentImageIndex}
                    nextImage={nextImage}
                    prevImage={prevImage}
                    setIsPaused={setIsPaused}
                    onOpen={handleImageClick}
                />
            ) : (
                <DesktopGallery images={safeImages} onOpen={handleImageClick} />
            )}
            {isModalOpen && (
                <ImageModal
                    images={safeImages}
                    initialIndex={openedIndex}
                    onClose={closeModal}
                />
            )}
        </>
    );
};

export default ImageGallery;
