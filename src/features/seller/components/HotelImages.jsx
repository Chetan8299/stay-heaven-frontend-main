import { ImagePlus, X } from "lucide-react";

const HotelImages = ({ images, canAddImages, addImages, removeImage }) => (
    <div className="sh-hotel-images">
        {images.map(({ url }, index) => (
            <div key={url}>
                <img src={url} alt="" />
                <button
                    type="button"
                    className="sh-icon-btn"
                    aria-label={`Remove photo ${index + 1}`}
                    onClick={() => removeImage(index)}
                >
                    <X size={20} strokeWidth={3} />
                </button>
            </div>
        ))}
        {canAddImages && (
            <label>
                <ImagePlus size={28} aria-hidden="true" />
                Add photos
                <input
                    type="file"
                    className="sr-only"
                    accept="image/*"
                    multiple
                    onChange={addImages}
                />
            </label>
        )}
    </div>
);

export default HotelImages;
