import EmailOtpFields from "@/features/profile/components/EmailOtpFields";

const ProfileFields = ({
    details,
    changeDetails,
    editMode,
    needsOtp,
    isBusy,
    emailVerified,
    sendOtp,
    otp,
    verifyOtp,
    setOtp,
}) => (
    <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Full Name</label>
                <input
                    type="text"
                    value={details.fullName}
                    onChange={(e) => changeDetails({ fullName: e.target.value })}
                    disabled={!editMode}
                    className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-200 disabled:bg-gray-100 disabled:cursor-not-allowed"
                />
            </div>
            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Username</label>
                <input
                    type="text"
                    value={details.username}
                    onChange={(e) => changeDetails({ username: e.target.value })}
                    disabled={!editMode}
                    className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-200 disabled:bg-gray-100 disabled:cursor-not-allowed"
                />
            </div>
            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                    Email Address
                </label>
                <input
                    type="email"
                    value={details.email}
                    onChange={(e) => changeDetails({ email: e.target.value })}
                    disabled={!editMode}
                    className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-200 disabled:bg-gray-100 disabled:cursor-not-allowed"
                />
                {needsOtp && (
                    <EmailOtpFields
                        isBusy={isBusy}
                        emailVerified={emailVerified}
                        sendOtp={sendOtp}
                        otp={otp}
                        verifyOtp={verifyOtp}
                        setOtp={setOtp}
                    />
                )}
            </div>
            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                    Phone Number
                </label>
                <input
                    type="tel"
                    value={details.phoneNumber}
                    onChange={(e) => changeDetails({ phoneNumber: e.target.value })}
                    disabled={!editMode}
                    className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-200 disabled:bg-gray-100 disabled:cursor-not-allowed"
                />
            </div>
        </div>
    </div>
);

export default ProfileFields;
