import useSignUp from "@/features/auth/hooks/useSignUp";
import AvatarPicker from "@/features/auth/components/AvatarPicker";
import {
    CardHeader,
    PageWrapper,
    SignUpCard,
    Title,
} from "@/features/auth/components/SignUp.styles";
import SignUpForm from "@/features/auth/components/SignUpForm";
import Preloader from "@/shared/components/Preloader";

const SignUp = () => {
    const {
        chooseAvatar,
        showAvatar,
        avatarRef,
        formData,
        isBusy,
        sendOtp,
        otpEntered,
        emailVerified,
        verifyOtp,
        showPassword,
        isLoading,
        goToLogin,
        handleAvatarChange,
        handleSignUp,
        handleInputChange,
        setOtpEntered,
        togglePasswordVisibility,
    } = useSignUp();

    if (isLoading) return <Preloader />;

    return (
        <PageWrapper>
            <SignUpCard>
                <CardHeader>
                    <Title>Create Account</Title>
                </CardHeader>

                <AvatarPicker
                    chooseAvatar={chooseAvatar}
                    showAvatar={showAvatar}
                    avatarRef={avatarRef}
                    handleAvatarChange={handleAvatarChange}
                />

                <SignUpForm
                    formData={formData}
                    isBusy={isBusy}
                    sendOtp={sendOtp}
                    otpEntered={otpEntered}
                    emailVerified={emailVerified}
                    verifyOtp={verifyOtp}
                    showPassword={showPassword}
                    isLoading={isLoading}
                    goToLogin={goToLogin}
                    handleSignUp={handleSignUp}
                    handleInputChange={handleInputChange}
                    setOtpEntered={setOtpEntered}
                    togglePasswordVisibility={togglePasswordVisibility}
                />
            </SignUpCard>
        </PageWrapper>
    );
};

export default SignUp;
