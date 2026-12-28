import { Camera } from "lucide-react";

const ProfilePicture = ({ selectedImage, editMode, handleImageChange }) => (
    <div className="sh-profile-picture">
        <span className="sh-portrait">
            <img src={selectedImage} alt="" />
        </span>
        {editMode && (
            <label className="sh-btn sh-btn-white">
                <Camera size={20} strokeWidth={3} /> Change photo
                <input
                    type="file"
                    className="sr-only"
                    accept="image/*"
                    onChange={handleImageChange}
                />
            </label>
        )}
    </div>
);

export default ProfilePicture;
