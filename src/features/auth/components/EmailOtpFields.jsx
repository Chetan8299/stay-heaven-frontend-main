import { Check } from "lucide-react";

/** Proves an email address is the visitor's, with a code sent to it. */
const EmailOtpFields = ({ isBusy, isVerified, sendOtp, otp, setOtp, verifyOtp }) => {
    if (isVerified) {
        return (
            <p className="sh-verified" role="status">
                <Check size={20} strokeWidth={4} /> Email verified
            </p>
        );
    }
    return (
        <div className="sh-otp">
            <button
                type="button"
                className="sh-btn sh-btn-white"
                disabled={isBusy}
                onClick={sendOtp}
            >
                Send OTP
            </button>
            <div className="sh-field">
                <input
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    aria-label="OTP from your email"
                    placeholder="OTP from your email"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                />
            </div>
            <button
                type="button"
                className="sh-btn"
                disabled={isBusy}
                onClick={verifyOtp}
            >
                Verify
            </button>
        </div>
    );
};

export default EmailOtpFields;
