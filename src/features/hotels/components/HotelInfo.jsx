import { Map } from "lucide-react";
import {
    City,
    Description,
    GuestFavourite,
    GuestReviews,
    Left,
    PinCode,
    RatingValue,
    RatingWrapper,
    ReviewCount,
    State,
    StyledRating,
} from "@/features/hotels/components/HotelDetails.styles";
import HotelFeatures from "@/features/hotels/components/HotelFeatures";

const HotelInfo = ({ hotelRating, reviews, hotel, openMap }) => (
    <Left>
        <GuestReviews>
            <GuestFavourite>Guest favourite</GuestFavourite>
            <RatingWrapper>
                <RatingValue>{hotelRating}</RatingValue>
                <StyledRating
                    name="half-rating"
                    precision={0.5}
                    value={hotelRating}
                    readOnly
                />
            </RatingWrapper>
            <ReviewCount>{reviews.length} Reviews</ReviewCount>
        </GuestReviews>

        <HotelFeatures facilities={hotel.facilities} />

        <Description>
            <p>Description: {hotel.description}</p>
        </Description>
        <div className="flex items-center gap-4">
            <p className="text-gray-700">Address: {hotel.address}</p>
            <button
                onClick={openMap}
                className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-md transition-colors"
                title="View on Map"
            >
                <Map size={18} className="w-4 h-4 md:w-[18px] md:h-[18px]" />
                <span className="hidden md:inline">View on Map</span>
            </button>
        </div>
        <City>
            <p>City: {hotel.city}</p>
        </City>
        <State>
            <p>State: {hotel.state}</p>
        </State>
        <PinCode>
            <p>Pin Code: {hotel.pinCode}</p>
        </PinCode>
    </Left>
);

export default HotelInfo;
