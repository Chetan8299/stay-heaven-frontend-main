import StayPhoto from "@/features/hotels/components/StayPhoto";

const WINDOWS = 5;

/** The hotel's photos as the windows of a building. */
const HotelWindows = ({ images = [], openPhoto }) => {
    const shown = images.slice(0, WINDOWS);
    const more = images.length - shown.length;

    return (
        <div className="sh-facade">
            <div className={`sh-windows sh-windows-${shown.length || 1}`}>
                {shown.map((src, index) => (
                    <button
                        type="button"
                        key={src}
                        aria-label={`Open photo ${index + 1} of ${images.length}`}
                        onClick={() => openPhoto(index)}
                    >
                        <StayPhoto src={src} index={index} />
                        {more > 0 && index === WINDOWS - 1 && <span>+{more} more</span>}
                    </button>
                ))}
                {shown.length === 0 && (
                    <div>
                        <StayPhoto />
                    </div>
                )}
            </div>
        </div>
    );
};

export default HotelWindows;
