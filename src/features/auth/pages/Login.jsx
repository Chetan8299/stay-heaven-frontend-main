import useLogin from "@/features/auth/hooks/useLogin";
import {
    CardHeader,
    LoginCard,
    PageWrapper,
    Subtitle,
    Title,
} from "@/features/auth/components/Login.styles";
import LoginForm from "@/features/auth/components/LoginForm";
import Preloader from "@/shared/components/Preloader";

const Login = () => {
    const {
        emailOrUsername,
        showPassword,
        password,
        isLoading,
        goToForgotPassword,
        goToSignUp,
        handleLogin,
        setEmailOrUsername,
        setPassword,
        togglePasswordVisibility,
    } = useLogin();

    if (isLoading) return <Preloader />;

    return (
        <PageWrapper>
            <LoginCard>
                <CardHeader>
                    <Title>Welcome Back</Title>
                    <Subtitle>Sign in to your account</Subtitle>
                </CardHeader>
                <LoginForm
                    emailOrUsername={emailOrUsername}
                    showPassword={showPassword}
                    password={password}
                    isLoading={isLoading}
                    goToForgotPassword={goToForgotPassword}
                    goToSignUp={goToSignUp}
                    handleLogin={handleLogin}
                    setEmailOrUsername={setEmailOrUsername}
                    setPassword={setPassword}
                    togglePasswordVisibility={togglePasswordVisibility}
                />
            </LoginCard>
        </PageWrapper>
    );
};

export default Login;
