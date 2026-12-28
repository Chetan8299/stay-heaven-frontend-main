import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import { resetPassword } from "@/features/auth/services/authService";
import useAction from "@/shared/hooks/useAction";

export default function useResetPassword() {
    const { id, token } = useParams();
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();
    const run = useAction();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!newPassword) {
            toast.error("Please enter a new password");
            return;
        }
        if (newPassword !== confirmPassword) {
            toast.error("The two passwords are different");
            return;
        }
        setIsLoading(true);
        const reset = await run(
            () => resetPassword(id, token, newPassword),
            "Password reset successfully",
        );
        setIsLoading(false);
        if (reset) navigate("/login");
    };

    return {
        newPassword,
        setNewPassword,
        confirmPassword,
        setConfirmPassword,
        isLoading,
        handleSubmit,
    };
}
