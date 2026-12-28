import { Camera } from "lucide-react";

const ProfilePicture = ({ selectedImage, editMode, handleImageChange }) => (
    <div className="relative h-32 bg-gradient-to-r from-emerald-500 to-emerald-600">
        <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2">
            <div className="relative group">
                <img
                    src={selectedImage}
                    alt="Profile"
                    className="w-32 h-32 rounded-full border-4 border-white shadow-lg transition-transform duration-300 group-hover:scale-105"
                />
                {editMode && (
                    <label className="absolute bottom-0 right-0 bg-teal-500 p-2 rounded-full cursor-pointer shadow-lg hover:bg-teal-600 transition-colors duration-200">
                        <Camera className="w-5 h-5 text-white" />
                        <input
                            type="file"
                            className="hidden"
                            accept="image/*"
                            onChange={handleImageChange}
                        />
                    </label>
                )}
            </div>
        </div>
    </div>
);

export default ProfilePicture;
