import { useEffect } from "react";
import { Link } from "react-router-dom";
import BookingDialog from "@/features/bookings/components/BookingDialog";
import PriceCard from "@/features/bookings/components/PriceCard";
import HotelInfo from "@/features/hotels/components/HotelInfo";
import HotelTop from "@/features/hotels/components/HotelTop";
import PhotoViewer from "@/features/hotels/components/PhotoViewer";
import Reviews from "@/features/hotels/components/Reviews";
import useHotelDetails from "@/features/hotels/hooks/useHotelDetails";
import SitePage from "@/shared/components/SitePage";
import useSiteMotion from "@/shared/hooks/useSiteMotion";
import "./HotelDetails.css";

const HotelDetails = () => {
    const {
        isLoading,
        hotel,
        booking,
        reviews,
        openedPhoto,
        openPhoto,
        closePhoto,
        handleShare,
        openMap,
    } = useHotelDetails();
    const motion = useSiteMotion({ contentKey: isLoading });
    const { holdScroll } = motion;
    const hasOverlay = booking.showPopup || openedPhoto !== null;

    useEffect(() => holdScroll(hasOverlay), [holdScroll, hasOverlay]);

    if (isLoading || !hotel._id) {
        return (
            <SitePage motion={motion}>
                <section className="sh-page-top sh-hotel-top sh-hotel-missing">
                    {isLoading ? (
                        <h1>Opening the door...</h1>
                    ) : (
                        <>
                            <h1>Nobody answers</h1>
                            <p className="sh-lead">
                                We couldn&apos;t open this stay. It may have closed, or
                                the connection dropped.
                            </p>
                            <Link to="/search" className="sh-btn">
                                See other stays
                            </Link>
                        </>
                    )}
                </section>
            </SitePage>
        );
    }

    return (
        <SitePage motion={motion}>
            <HotelTop
                hotel={hotel}
                ratingText={reviews.ratingText}
                handleShare={handleShare}
                openPhoto={openPhoto}
            />
            <section className="sh-band sh-hotel-body">
                <div className="sh-in sh-hotel-layout">
                    <PriceCard
                        hotel={hotel}
                        isLoggedIn={reviews.isLoggedIn}
                        handleBookClick={booking.handleBookClick}
                    />
                    <HotelInfo hotel={hotel} openMap={openMap} />
                </div>
            </section>
            <Reviews {...reviews} />
            {booking.showPopup && <BookingDialog hotel={hotel} {...booking} />}
            {openedPhoto !== null && (
                <PhotoViewer
                    images={hotel.images}
                    initialIndex={openedPhoto}
                    onClose={closePhoto}
                />
            )}
        </SitePage>
    );
};

export default HotelDetails;
