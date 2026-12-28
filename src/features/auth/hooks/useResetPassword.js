import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import { resetPassword } from "@/features/auth/services/authService";
import useAction from "@/shared/hooks/useAction";

export default function useResetPassword() {
    const { id, token } = useParams();
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const navigate = useNavigate();
    const run = useAction();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!newPassword || newPassword !== confirmPassword) {
            toast.error("Please enter new password and confirm password");
            return;
        }
        const reset = await run(
            () => resetPassword(id, token, newPassword),
            "Password reset successfully",
        );
        if (reset) navigate("/login");
    };

    return {
        newPassword,
        setNewPassword,
        confirmPassword,
        setConfirmPassword,
        handleSubmit,
    };
}
