import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { requestPasswordReset } from "@/features/auth/services/authService";
import useAction from "@/shared/hooks/useAction";

export default function useForgotPassword() {
    const [username, setUsername] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();
    const run = useAction();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!username) {
            toast.error("Please enter username");
            return;
        }
        setIsLoading(true);
        const sent = await run(
            () => requestPasswordReset(username),
            "Password reset link sent to your email",
        );
        setIsLoading(false);
        if (sent) navigate("/login");
    };

    return {
        username,
        setUsername,
        isLoading,
        handleSubmit,
        goToLogin: () => navigate("/login"),
    };
}
