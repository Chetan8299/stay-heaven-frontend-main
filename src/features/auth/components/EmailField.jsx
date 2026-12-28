import { Mail } from "lucide-react";
import {
    IconWrapper,
    Input,
    InputGroup,
    InputWrapper,
} from "@/features/auth/components/SignUp.styles";

const EmailField = ({ email, isBusy, sendOtp, handleInputChange }) => (
    <div className="flex justify-between">
        <InputGroup className="w-4/6">
            <InputWrapper>
                <IconWrapper>
                    <Mail size={20} color="#666" />
                </IconWrapper>
                <Input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={email}
                    onChange={handleInputChange}
                />
            </InputWrapper>
        </InputGroup>

        <button
            type="button"
            disabled={isBusy}
            onClick={sendOtp}
            className="btn max-sm:scale-75 bg-green-500 text-white hover:bg-green-600"
        >
            Send OTP
        </button>
    </div>
);

export default EmailField;
