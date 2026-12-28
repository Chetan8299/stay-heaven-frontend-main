import { FaShareAlt } from "react-icons/fa";
import {
    ActionButtons,
    PropertyName,
    ShareButton,
    TitleSection,
} from "@/features/hotels/components/HotelDetails.styles";

const HotelTitle = ({ hotel, handleShare }) => (
    <TitleSection>
        <PropertyName
            style={{
                fontFamily: "Josefin Sans, sans-serif",
                fontOpticalSizing: "auto",
                fontWeight: 800,
                fontStyle: "normal",
                marginTop: "10px",
            }}
        >
            {hotel.title}
        </PropertyName>
        <ActionButtons>
            <ShareButton onClick={handleShare}>
                <FaShareAlt />
            </ShareButton>
        </ActionButtons>
    </TitleSection>
);

export default HotelTitle;
