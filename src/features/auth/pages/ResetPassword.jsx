import useResetPassword from "@/features/auth/hooks/useResetPassword";
import { Card, Wrapper } from "@/features/auth/components/ResetPassword.styles";
import ResetPasswordForm from "@/features/auth/components/ResetPasswordForm";
import Navbar from "@/shared/components/Navbar";

const ResetPassword = () => {
    const {
        newPassword,
        confirmPassword,
        handleSubmit,
        setNewPassword,
        setConfirmPassword,
    } = useResetPassword();

    return (
        <>
            <Navbar />
            <Wrapper>
                <Card>
                    <ResetPasswordForm
                        newPassword={newPassword}
                        confirmPassword={confirmPassword}
                        handleSubmit={handleSubmit}
                        setNewPassword={setNewPassword}
                        setConfirmPassword={setConfirmPassword}
                    />
                </Card>
            </Wrapper>
        </>
    );
};

export default ResetPassword;
