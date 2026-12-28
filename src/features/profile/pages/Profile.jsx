import ProfileDetails from "@/features/profile/components/ProfileDetails";
import ProfileForm from "@/features/profile/components/ProfileForm";
import ProfilePicture from "@/features/profile/components/ProfilePicture";
import useProfile from "@/features/profile/hooks/useProfile";
import LoginNeeded from "@/shared/components/LoginNeeded";
import PopHeading from "@/shared/components/PopHeading";
import SitePage from "@/shared/components/SitePage";
import useSiteMotion from "@/shared/hooks/useSiteMotion";
import "./Profile.css";

const Profile = () => {
    const profile = useProfile();
    const motion = useSiteMotion();

    if (!profile.isLoggedIn) return <LoginNeeded text="Log in to see your profile." />;

    return (
        <SitePage motion={motion}>
            <section className="sh-page-top sh-profile">
                <div className="sh-in">
                    <ProfilePicture
                        selectedImage={profile.selectedImage}
                        editMode={profile.editMode}
                        handleImageChange={profile.handleImageChange}
                    />
                    <div>
                        <PopHeading as="h1">{`Hello, ${profile.firstName}`}</PopHeading>
                        <div className="sh-profile-card">
                            {profile.editMode ? (
                                <ProfileForm {...profile} />
                            ) : (
                                <ProfileDetails {...profile} />
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </SitePage>
    );
};

export default Profile;
