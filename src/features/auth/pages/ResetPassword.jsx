import AuthPage from "@/features/auth/components/AuthPage";
import ResetPasswordForm from "@/features/auth/components/ResetPasswordForm";
import useResetPassword from "@/features/auth/hooks/useResetPassword";

const ResetPassword = () => {
    const resetPassword = useResetPassword();

    return (
        <AuthPage title="Cut a new key" text="Choose your new password." facade={3}>
            <ResetPasswordForm {...resetPassword} />
        </AuthPage>
    );
};

export default ResetPassword;
