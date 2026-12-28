import { Camera } from "lucide-react";
import {
    AvatarImage,
    AvatarOverlay,
    AvatarPlaceholder,
    AvatarWrapper,
    HiddenInput,
} from "@/features/auth/components/SignUp.styles";

const AvatarPicker = ({ chooseAvatar, showAvatar, avatarRef, handleAvatarChange }) => (
    <AvatarWrapper onClick={chooseAvatar}>
        {showAvatar ? (
            <AvatarImage src={showAvatar} alt="Profile" />
        ) : (
            <AvatarPlaceholder>
                <Camera size={24} color="#666" />
            </AvatarPlaceholder>
        )}
        <AvatarOverlay>
            <span>Upload Photo</span>
        </AvatarOverlay>
        <HiddenInput
            ref={avatarRef}
            type="file"
            accept="image/*"
            onChange={handleAvatarChange}
        />
    </AvatarWrapper>
);

export default AvatarPicker;
