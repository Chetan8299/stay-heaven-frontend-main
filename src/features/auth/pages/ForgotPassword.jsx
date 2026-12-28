import { Link } from "react-router-dom";
import AuthPage from "@/features/auth/components/AuthPage";
import ForgotPasswordForm from "@/features/auth/components/ForgotPasswordForm";
import useForgotPassword from "@/features/auth/hooks/useForgotPassword";

const ForgotPassword = () => {
    const forgotPassword = useForgotPassword();

    return (
        <AuthPage
            title="Lost your key?"
            text="Tell us who you are and we'll email you a link to set a new password."
            facade={2}
        >
            <ForgotPasswordForm {...forgotPassword} />
            <div className="sh-auth-links">
                <Link to="/login" className="sh-text-btn">
                    Back to log in
                </Link>
            </div>
        </AuthPage>
    );
};

export default ForgotPassword;
