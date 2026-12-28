import AvatarPicker from "@/features/auth/components/AvatarPicker";
import EmailOtpFields from "@/features/auth/components/EmailOtpFields";
import PasswordField from "@/features/auth/components/PasswordField";
import TextField from "@/shared/components/TextField";

const SignUpForm = ({
    formData,
    handleInputChange,
    avatarPreview,
    handleAvatarChange,
    otpProps,
    isLoading,
    handleSignUp,
}) => (
    <form onSubmit={handleSignUp} noValidate>
        <AvatarPicker preview={avatarPreview} onChange={handleAvatarChange} />
        <TextField
            id="fullname"
            name="fullname"
            label="Full name"
            autoComplete="name"
            value={formData.fullname}
            onChange={handleInputChange}
        />
        <TextField
            id="username"
            name="username"
            label="Username"
            autoComplete="username"
            autoCapitalize="none"
            value={formData.username}
            onChange={handleInputChange}
        />
        <TextField
            id="email"
            name="email"
            label="Email"
            type="email"
            autoComplete="email"
            value={formData.email}
            onChange={handleInputChange}
        >
            <EmailOtpFields {...otpProps} />
        </TextField>
        <TextField
            id="phone"
            name="phone"
            label="Phone number"
            type="tel"
            autoComplete="tel-national"
            maxLength={10}
            placeholder="10 digits"
            value={formData.phone}
            onChange={handleInputChange}
        />
        <PasswordField
            id="password"
            name="password"
            label="Password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            value={formData.password}
            onChange={handleInputChange}
        />
        <button className="sh-btn" disabled={isLoading}>
            {isLoading ? "Creating your account..." : "Create account"}
        </button>
    </form>
);

export default SignUpForm;
