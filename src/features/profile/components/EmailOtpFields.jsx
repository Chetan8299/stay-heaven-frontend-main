const EmailOtpFields = ({ isBusy, emailVerified, sendOtp, otp, verifyOtp, setOtp }) => (
    <div className="flex gap-2">
        <button
            type="button"
            disabled={isBusy || emailVerified}
            onClick={sendOtp}
            className="px-3 py-2 bg-emerald-500 text-white rounded-md hover:bg-emerald-600 disabled:opacity-50 whitespace-nowrap"
        >
            Send OTP
        </button>
        <input
            type="text"
            inputMode="numeric"
            aria-label="Email OTP"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            disabled={emailVerified}
            className="min-w-0 flex-1 px-3 py-2 border rounded-md disabled:bg-gray-100"
        />
        <button
            type="button"
            disabled={isBusy || emailVerified}
            onClick={verifyOtp}
            className="px-3 py-2 bg-emerald-500 text-white rounded-md hover:bg-emerald-600 disabled:opacity-50"
        >
            {emailVerified ? "Verified" : "Verify"}
        </button>
    </div>
);

export default EmailOtpFields;
