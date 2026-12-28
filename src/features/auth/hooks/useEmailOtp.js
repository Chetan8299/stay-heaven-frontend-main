import { useState } from "react";
import toast from "react-hot-toast";
import * as authService from "@/features/auth/services/authService";
import useHandleErr from "@/shared/hooks/useHandleErr";

export const normalizeEmail = (email = "") => email.trim().toLowerCase();

/** Sends and checks email OTPs. The code itself is only known to the server. */
export default function useEmailOtp() {
    const [verifiedEmail, setVerifiedEmail] = useState(null);
    const [isBusy, setIsBusy] = useState(false);
    const handleError = useHandleErr();

    const run = async (request, successMessage) => {
        if (isBusy) return false;
        setIsBusy(true);
        try {
            await request();
            toast.success(successMessage);
            return true;
        } catch (error) {
            handleError(error);
            return false;
        } finally {
            setIsBusy(false);
        }
    };

    const sendOtp = async (email) => {
        if (!email) {
            toast.error("Please enter email");
            return;
        }
        const sent = await run(
            () => authService.sendOtp(email),
            "OTP sent successfully",
        );
        if (sent) setVerifiedEmail(null); // a new code replaces the old check
    };

    const verifyOtp = async (email, otp) => {
        if (!otp) {
            toast.error("Please enter the OTP");
            return;
        }
        const verified = await run(
            () => authService.verifyOtp(email, otp),
            "OTP verified successfully",
        );
        if (verified) setVerifiedEmail(normalizeEmail(email));
    };

    // Editing the email after verifying it requires a new OTP.
    const isVerified = (email) =>
        verifiedEmail !== null && verifiedEmail === normalizeEmail(email);

    return { sendOtp, verifyOtp, isVerified, isBusy };
}
