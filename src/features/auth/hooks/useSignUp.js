import { useRef, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { register } from "@/features/auth/services/authService";
import uploadFile from "@/shared/services/uploadFile";
import useAction from "@/shared/hooks/useAction";
import useEmailOtp from "./useEmailOtp";

/** Returns what is wrong with the form, or null. */
function findProblem({ formData, avatar, emailVerified }) {
    if (!avatar) return "Please upload a profile picture";
    if (!formData.fullname.trim()) return "Please enter your full name";
    if (!formData.username.trim()) return "Please enter a username";
    if (!formData.email.trim()) return "Please enter your email address";
    if (!emailVerified) return "Please verify your email with OTP";
    if (!formData.phone.trim()) return "Please enter your phone number";
    if (!formData.password) return "Please enter a password";
    if (formData.password.length < 8)
        return "Password must be at least 8 characters long";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
        return "Please enter a valid email address";
    if (!/^\d{10}$/.test(formData.phone))
        return "Please enter a valid 10-digit phone number";
    return null;
}

export default function useSignUp() {
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        fullname: "",
        phone: "",
    });
    const [avatar, setAvatar] = useState(null);
    const [showAvatar, setShowAvatar] = useState(null);
    const [showPassword, setShowPassword] = useState(false);
    const [otpEntered, setOtpEntered] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const avatarRef = useRef(null);
    const { sendOtp, verifyOtp, isVerified, isBusy } = useEmailOtp();
    const navigate = useNavigate();
    const run = useAction();
    const emailVerified = isVerified(formData.email);

    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setAvatar(file);
        setShowAvatar(URL.createObjectURL(file));
    };

    const handleSignUp = async (e) => {
        e.preventDefault();
        const problem = findProblem({ formData, avatar, emailVerified });
        if (problem) {
            toast.error(problem);
            return;
        }

        setIsLoading(true);
        const created = await run(async () => {
            const { username, email, password, fullname, phone } = formData;
            await register({
                username,
                email,
                password,
                avatar: await uploadFile(avatar),
                fullName: fullname,
                phoneNumber: phone,
            });
        }, "Account created successfully!");
        setIsLoading(false);
        if (created) navigate("/login");
    };

    return {
        formData,
        handleInputChange: (e) =>
            setFormData({ ...formData, [e.target.name]: e.target.value }),
        avatarRef,
        showAvatar,
        chooseAvatar: () => avatarRef.current.click(),
        handleAvatarChange,
        showPassword,
        togglePasswordVisibility: () => setShowPassword((show) => !show),
        otpEntered,
        setOtpEntered,
        emailVerified,
        isBusy,
        sendOtp: () => sendOtp(formData.email),
        verifyOtp: () => verifyOtp(formData.email, otpEntered),
        isLoading,
        handleSignUp,
        goToLogin: () => navigate("/login"),
    };
}
