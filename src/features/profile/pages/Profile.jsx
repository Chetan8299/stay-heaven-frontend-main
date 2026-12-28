import useProfile from "@/features/profile/hooks/useProfile";
import ProfileActions from "@/features/profile/components/ProfileActions";
import ProfileFields from "@/features/profile/components/ProfileFields";
import ProfilePicture from "@/features/profile/components/ProfilePicture";

const Profile = () => {
    const {
        selectedImage,
        editMode,
        startEditing,
        loading,
        cancelEditing,
        details,
        changeDetails,
        needsOtp,
        isBusy,
        emailVerified,
        sendOtp,
        otp,
        verifyOtp,
        handleImageChange,
        handleUpdateProfile,
        setOtp,
    } = useProfile();

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-xl overflow-hidden mt-32">
                <ProfilePicture
                    selectedImage={selectedImage}
                    editMode={editMode}
                    handleImageChange={handleImageChange}
                />

                <div className="mt-20 px-8 py-6">
                    <ProfileActions
                        editMode={editMode}
                        startEditing={startEditing}
                        loading={loading}
                        cancelEditing={cancelEditing}
                        handleUpdateProfile={handleUpdateProfile}
                    />

                    <ProfileFields
                        details={details}
                        changeDetails={changeDetails}
                        editMode={editMode}
                        needsOtp={needsOtp}
                        isBusy={isBusy}
                        emailVerified={emailVerified}
                        sendOtp={sendOtp}
                        otp={otp}
                        verifyOtp={verifyOtp}
                        setOtp={setOtp}
                    />
                </div>
            </div>
        </div>
    );
};

export default Profile;
