import { useState } from "react";
import { useLocation } from "react-router-dom";
import { login } from "@/features/auth/services/authService";
import useAction from "@/shared/hooks/useAction";

export default function useLogin() {
    const [emailOrUsername, setEmailOrUsername] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const { state } = useLocation();
    const run = useAction();

    const handleLogin = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        const loggedIn = await run(() => login(emailOrUsername, password));
        // A full reload starts the live connection as this user.
        if (loggedIn) window.location.href = state?.from ?? "/";
        else setIsLoading(false);
    };

    return {
        emailOrUsername,
        setEmailOrUsername,
        password,
        setPassword,
        isLoading,
        handleLogin,
    };
}
