import { Link, useLocation } from "react-router-dom";
import AuthPage from "@/features/auth/components/AuthPage";
import LoginForm from "@/features/auth/components/LoginForm";
import useLogin from "@/features/auth/hooks/useLogin";

const Login = () => {
    const login = useLogin();
    const { state } = useLocation();

    return (
        <AuthPage title="Welcome back" text="Your room key is right here." facade={0}>
            <LoginForm {...login} />
            <div className="sh-auth-links">
                <Link to="/signup" state={state} className="sh-text-btn">
                    Create an account
                </Link>
                <Link to="/forgotPassword" className="sh-text-btn">
                    Forgot your password?
                </Link>
            </div>
        </AuthPage>
    );
};

export default Login;
