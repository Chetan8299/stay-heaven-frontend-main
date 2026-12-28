import { Link, useLocation } from "react-router-dom";
import AuthPage from "@/features/auth/components/AuthPage";
import SignUpForm from "@/features/auth/components/SignUpForm";
import useSignUp from "@/features/auth/hooks/useSignUp";

const SignUp = () => {
    const signUp = useSignUp();
    const { state } = useLocation();

    return (
        <AuthPage
            title="Check in"
            text="One account to book rooms and chat with the concierge."
            facade={1}
        >
            <SignUpForm {...signUp} />
            <div className="sh-auth-links">
                <Link to="/login" state={state} className="sh-text-btn">
                    Already have an account? Log in
                </Link>
            </div>
        </AuthPage>
    );
};

export default SignUp;
