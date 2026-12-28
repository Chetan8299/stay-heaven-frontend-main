import TextField from "@/shared/components/TextField";

const ForgotPasswordForm = ({ username, isLoading, handleSubmit, setUsername }) => (
    <form onSubmit={handleSubmit} noValidate>
        <TextField
            id="identity"
            label="Email or username"
            autoComplete="username"
            autoCapitalize="none"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
        />
        <button className="sh-btn" disabled={isLoading}>
            {isLoading ? "Sending..." : "Send the link"}
        </button>
    </form>
);

export default ForgotPasswordForm;
