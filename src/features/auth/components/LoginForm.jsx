import PasswordField from "@/features/auth/components/PasswordField";
import TextField from "@/shared/components/TextField";

const LoginForm = ({
    emailOrUsername,
    setEmailOrUsername,
    password,
    setPassword,
    isLoading,
    handleLogin,
}) => (
    <form onSubmit={handleLogin}>
        <TextField
            id="identity"
            label="Email or username"
            autoComplete="username"
            autoCapitalize="none"
            required
            value={emailOrUsername}
            onChange={(e) => setEmailOrUsername(e.target.value)}
        />
        <PasswordField
            id="password"
            label="Password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
        />
        <button className="sh-btn" disabled={isLoading}>
            {isLoading ? "Logging in..." : "Log in"}
        </button>
    </form>
);

export default LoginForm;
