import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "@/features/auth/services/authService";
import useAction from "@/shared/hooks/useAction";

export default function useLogin() {
    const [emailOrUsername, setEmailOrUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();
    const run = useAction();

    const handleLogin = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        const loggedIn = await run(() => login(emailOrUsername, password));
        // A full reload starts the live connection as this user.
        if (loggedIn) window.location.href = "/";
        else setIsLoading(false);
    };

    return {
        emailOrUsername,
        setEmailOrUsername,
        password,
        setPassword,
        showPassword,
        togglePasswordVisibility: () => setShowPassword((show) => !show),
        isLoading,
        handleLogin,
        goToSignUp: () => navigate("/signup"),
        goToForgotPassword: () => navigate("/forgotPassword"),
    };
}
