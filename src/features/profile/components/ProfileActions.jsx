import { Check, Pencil, X } from "lucide-react";

const ProfileActions = ({
    editMode,
    startEditing,
    loading,
    cancelEditing,
    handleUpdateProfile,
}) => (
    <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Profile Details</h2>
        {!editMode ? (
            <button
                onClick={startEditing}
                className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-md hover:bg-emerald-600 transition-colors duration-200"
            >
                <Pencil className="w-4 h-4" /> Edit Profile
            </button>
        ) : (
            <div className="flex gap-2">
                <button
                    onClick={handleUpdateProfile}
                    disabled={loading}
                    className="flex items-center gap-2 px-4 py-2 bg-teal-500 text-white rounded-md hover:bg-teal-600 transition-colors duration-200 disabled:opacity-50"
                >
                    <Check className="w-4 h-4" /> Save
                </button>
                <button
                    onClick={cancelEditing}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors duration-200"
                >
                    <X className="w-4 h-4" /> Cancel
                </button>
            </div>
        )}
    </div>
);

export default ProfileActions;
