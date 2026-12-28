import { FACILITIES } from "@/features/hotels/data/facilities";
import {
    CheckboxContainer,
    CheckboxLabel,
    Features,
    IconWrapper,
} from "./HotelDetails.styles";

const HotelFeatures = ({ facilities = [] }) => (
    <Features>
        <CheckboxContainer>
            {FACILITIES.filter(({ name }) => facilities.includes(name)).map(
                ({ name, label, Icon, size = 24 }) => (
                    <CheckboxLabel key={name} checked>
                        <IconWrapper>
                            <Icon size={size} />
                        </IconWrapper>
                        {label}
                    </CheckboxLabel>
                ),
            )}
        </CheckboxContainer>
    </Features>
);

export default HotelFeatures;
