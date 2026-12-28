import EmailOtpFields from "@/features/auth/components/EmailOtpFields";
import TextField from "@/shared/components/TextField";

const ProfileForm = ({
    details,
    changeDetails,
    needsOtp,
    otpProps,
    loading,
    cancelEditing,
    handleUpdateProfile,
}) => (
    <form
        noValidate
        onSubmit={(e) => {
            e.preventDefault();
            handleUpdateProfile();
        }}
    >
        <TextField
            id="full-name"
            label="Full name"
            autoComplete="name"
            value={details.fullName}
            onChange={(e) => changeDetails({ fullName: e.target.value })}
        />
        <TextField
            id="username"
            label="Username"
            autoComplete="username"
            autoCapitalize="none"
            value={details.username}
            onChange={(e) => changeDetails({ username: e.target.value })}
        />
        <TextField
            id="email"
            label="Email"
            type="email"
            autoComplete="email"
            value={details.email}
            onChange={(e) => changeDetails({ email: e.target.value })}
        >
            {needsOtp && <EmailOtpFields {...otpProps} />}
        </TextField>
        <TextField
            id="phone"
            label="Phone number"
            type="tel"
            autoComplete="tel-national"
            maxLength={10}
            value={details.phoneNumber}
            onChange={(e) => changeDetails({ phoneNumber: e.target.value })}
        />
        <div className="sh-actions">
            <button className="sh-btn" disabled={loading}>
                {loading ? "Saving..." : "Save"}
            </button>
            <button
                type="button"
                className="sh-btn sh-btn-pink"
                disabled={loading}
                onClick={cancelEditing}
            >
                Cancel
            </button>
        </div>
    </form>
);

export default ProfileForm;
