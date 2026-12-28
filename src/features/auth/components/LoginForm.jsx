import { ArrowRight, Eye, EyeOff, Lock, Mail } from "lucide-react";
import {
    ArrowIconWrapper,
    Divider,
    DividerLine,
    DividerText,
    EyeButton,
    Form,
    GoogleButton,
    IconWrapper,
    Input,
    InputGroup,
    InputWrapper,
    LinkButton,
    LinksContainer,
    LoginButton,
} from "@/features/auth/components/Login.styles";

const LoginForm = ({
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
}) => (
    <Form onSubmit={handleLogin}>
        <InputGroup>
            <InputWrapper>
                <IconWrapper>
                    <Mail size={20} color="#666" />
                </IconWrapper>
                <Input
                    type="text"
                    placeholder="Email or Username"
                    value={emailOrUsername}
                    onChange={(e) => setEmailOrUsername(e.target.value)}
                />
            </InputWrapper>
        </InputGroup>

        <InputGroup>
            <InputWrapper>
                <IconWrapper>
                    <Lock size={20} color="#666" />
                </IconWrapper>
                <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <EyeButton
                    type="button"
                    onClick={togglePasswordVisibility}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                >
                    {showPassword ? (
                        <Eye size={20} color="#666" />
                    ) : (
                        <EyeOff size={20} color="#666" />
                    )}
                </EyeButton>
            </InputWrapper>
        </InputGroup>

        <LoginButton type="submit" disabled={isLoading}>
            <span>Sign In</span>
            <ArrowIconWrapper>
                <ArrowRight size={20} />
            </ArrowIconWrapper>
        </LoginButton>

        <LinksContainer>
            <LinkButton onClick={goToForgotPassword}>Forgot Password?</LinkButton>
        </LinksContainer>

        <Divider>
            <DividerLine />
            <DividerText>or continue with</DividerText>
            <DividerLine />
        </Divider>

        <GoogleButton type="button" onClick={goToSignUp}>
            <span>Creating your new account</span>
        </GoogleButton>
    </Form>
);

export default LoginForm;
