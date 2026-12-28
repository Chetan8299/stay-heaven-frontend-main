import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import useEmailOtp, { normalizeEmail } from "@/features/auth/hooks/useEmailOtp";
import { updateUser } from "@/features/auth/state/userSlice";
import {
    changeDraft,
    startEditing,
    stopEditing,
} from "@/features/profile/state/profileSlice";
import { updateProfile } from "@/features/profile/services/profileService";
import uploadFile from "@/shared/services/uploadFile";
import useAction from "@/shared/hooks/useAction";

const pickDetails = ({ username, email, fullName, phoneNumber, avatar }) => ({
    username,
    email,
    fullName,
    phoneNumber,
    avatar,
});

export default function useProfile() {
    const { isLoggedIn, userData: user } = useSelector((state) => state.user);
    const { editMode, draft } = useSelector((state) => state.profile);
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [otp, setOtp] = useState("");
    const [loading, setLoading] = useState(false);
    const { sendOtp, verifyOtp, isVerified, isBusy } = useEmailOtp();
    const dispatch = useDispatch();
    const run = useAction();

    const details = editMode ? draft : pickDetails(user);
    const emailChanged = normalizeEmail(details.email) !== normalizeEmail(user.email);
    const emailVerified = isVerified(details.email);

    const cancelEditing = () => {
        dispatch(stopEditing());
        setFile(null);
        setPreview(null);
        setOtp("");
    };

    useEffect(() => {
        dispatch(stopEditing()); // Forget edits left behind on an earlier visit.
    }, [dispatch]);

    const findProblem = () => {
        if (Object.values(details).some((value) => !value))
            return "All fields are required";
        if (details.phoneNumber.length !== 10) return "Invalid phone number";
        if (emailChanged && !emailVerified)
            return "Please verify your new email with OTP";
        return null;
    };

    const handleUpdateProfile = async () => {
        const problem = findProblem();
        if (problem) {
            toast.error(problem);
            return;
        }
        setLoading(true);
        await run(async () => {
            const avatar = file ? await uploadFile(file) : details.avatar;
            const saved = { ...details, avatar };
            await updateProfile(saved);
            // Keep the rest of the user: the response has no populated bookings.
            dispatch(updateUser(saved));
            cancelEditing();
        }, "Profile updated successfully");
        setLoading(false);
    };

    return {
        isLoggedIn,
        firstName: (user.fullName ?? "").trim().split(/\s+/)[0],
        details,
        changeDetails: (changes) => dispatch(changeDraft(changes)),
        selectedImage: preview ?? details.avatar,
        handleImageChange: (e) => {
            const image = e.target.files?.[0];
            if (!image) return;
            setFile(image);
            setPreview(URL.createObjectURL(image));
        },
        editMode,
        startEditing: () => dispatch(startEditing(pickDetails(user))),
        cancelEditing,
        loading,
        handleUpdateProfile,
        needsOtp: editMode && emailChanged,
        otpProps: {
            isBusy,
            isVerified: emailVerified,
            otp,
            setOtp,
            sendOtp: () => sendOtp(details.email),
            verifyOtp: () => verifyOtp(details.email, otp),
        },
    };
}
