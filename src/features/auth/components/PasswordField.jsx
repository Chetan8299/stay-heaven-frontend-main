import { Eye, EyeOff, Lock } from "lucide-react";
import {
    EyeButton,
    IconWrapper,
    Input,
    InputGroup,
    InputWrapper,
} from "@/features/auth/components/SignUp.styles";

const PasswordField = ({
    showPassword,
    password,
    handleInputChange,
    togglePasswordVisibility,
}) => (
    <InputGroup>
        <InputWrapper>
            <IconWrapper>
                <Lock size={20} color="#666" />
            </IconWrapper>
            <Input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                value={password}
                onChange={handleInputChange}
            />
            <EyeButton type="button" onClick={togglePasswordVisibility}>
                {showPassword ? (
                    <Eye size={20} color="#666" />
                ) : (
                    <EyeOff size={20} color="#666" />
                )}
            </EyeButton>
        </InputWrapper>
    </InputGroup>
);

export default PasswordField;
