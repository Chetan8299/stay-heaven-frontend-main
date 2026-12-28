import { Share2 } from "lucide-react";
import HotelWindows from "@/features/hotels/components/HotelWindows";
import PopHeading from "@/shared/components/PopHeading";

const HotelTop = ({ hotel, ratingText, handleShare, openPhoto }) => (
    <section className="sh-page-top sh-hotel-top">
        <div className="sh-in">
            <PopHeading as="h1">{hotel.title}</PopHeading>
            <div className="sh-hotel-facts">
                <p className="sh-lead">
                    <span className="sh-place">
                        {hotel.city}, {hotel.state}
                    </span>
                    <br />
                    {ratingText}
                </p>
                <button
                    type="button"
                    className="sh-btn sh-btn-white"
                    onClick={handleShare}
                >
                    <Share2 size={20} strokeWidth={3} />
                    Share
                </button>
            </div>
            <HotelWindows images={hotel.images} openPhoto={openPhoto} />
        </div>
    </section>
);

export default HotelTop;
