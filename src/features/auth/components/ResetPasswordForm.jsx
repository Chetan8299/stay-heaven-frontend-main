import PasswordField from "@/features/auth/components/PasswordField";

const ResetPasswordForm = ({
    newPassword,
    confirmPassword,
    isLoading,
    handleSubmit,
    setNewPassword,
    setConfirmPassword,
}) => (
    <form onSubmit={handleSubmit} noValidate>
        <PasswordField
            id="new-password"
            label="New password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
        />
        <PasswordField
            id="confirm-password"
            label="Type it once more"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
        />
        <button className="sh-btn" disabled={isLoading}>
            {isLoading ? "Saving..." : "Save password"}
        </button>
    </form>
);

export default ResetPasswordForm;
