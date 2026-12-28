import { ArrowRight, Phone, User } from "lucide-react";
import EmailField from "@/features/auth/components/EmailField";
import OtpField from "@/features/auth/components/OtpField";
import PasswordField from "@/features/auth/components/PasswordField";
import {
    ArrowIconWrapper,
    Divider,
    DividerLine,
    DividerText,
    Form,
    IconWrapper,
    Input,
    InputGroup,
    InputWrapper,
    LoginLink,
    SignUpButton,
} from "@/features/auth/components/SignUp.styles";

const SignUpForm = ({
    formData,
    isBusy,
    sendOtp,
    otpEntered,
    emailVerified,
    verifyOtp,
    showPassword,
    isLoading,
    goToLogin,
    handleSignUp,
    handleInputChange,
    setOtpEntered,
    togglePasswordVisibility,
}) => (
    <Form onSubmit={handleSignUp}>
        <InputGroup>
            <InputWrapper>
                <IconWrapper>
                    <User size={20} color="#666" />
                </IconWrapper>
                <Input
                    type="text"
                    name="fullname"
                    placeholder="Full Name"
                    value={formData.fullname}
                    onChange={handleInputChange}
                />
            </InputWrapper>
        </InputGroup>

        <InputGroup>
            <InputWrapper>
                <IconWrapper>
                    <User size={20} color="#666" />
                </IconWrapper>
                <Input
                    type="text"
                    name="username"
                    placeholder="Username"
                    value={formData.username}
                    onChange={handleInputChange}
                />
            </InputWrapper>
        </InputGroup>

        <EmailField
            email={formData.email}
            isBusy={isBusy}
            sendOtp={sendOtp}
            handleInputChange={handleInputChange}
        />
        <OtpField
            otpEntered={otpEntered}
            isBusy={isBusy}
            emailVerified={emailVerified}
            verifyOtp={verifyOtp}
            setOtpEntered={setOtpEntered}
        />
        <InputGroup>
            <InputWrapper>
                <IconWrapper>
                    <Phone size={20} color="#666" />
                </IconWrapper>
                <Input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleInputChange}
                />
            </InputWrapper>
        </InputGroup>

        <PasswordField
            showPassword={showPassword}
            password={formData.password}
            handleInputChange={handleInputChange}
            togglePasswordVisibility={togglePasswordVisibility}
        />

        <SignUpButton type="submit" disabled={isLoading}>
            <span>Create Account</span>
            <ArrowIconWrapper>
                <ArrowRight size={20} />
            </ArrowIconWrapper>
        </SignUpButton>

        <Divider>
            <DividerLine />
            <DividerText>or</DividerText>
            <DividerLine />
        </Divider>

        <LoginLink type="button" onClick={goToLogin}>
            <span>Already have an account? Sign In</span>
        </LoginLink>
    </Form>
);

export default SignUpForm;
