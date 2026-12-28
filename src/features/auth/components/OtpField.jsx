import { TbPasswordMobilePhone } from "react-icons/tb";
import {
    IconWrapper,
    Input,
    InputGroup,
    InputWrapper,
} from "@/features/auth/components/SignUp.styles";

const OtpField = ({ otpEntered, isBusy, emailVerified, verifyOtp, setOtpEntered }) => (
    <div className="flex justify-between">
        <InputGroup className="w-4/6">
            <InputWrapper>
                <IconWrapper>
                    <TbPasswordMobilePhone size={20} color="#666" />
                </IconWrapper>
                <Input
                    type="text"
                    name="email-otp"
                    placeholder="Enter OTP"
                    value={otpEntered}
                    onChange={(e) => setOtpEntered(e.target.value)}
                />
            </InputWrapper>
        </InputGroup>
        <button
            type="button"
            disabled={isBusy || emailVerified}
            onClick={verifyOtp}
            className="btn max-sm:scale-75 bg-green-500 text-white hover:bg-green-600"
        >
            {emailVerified ? "Verified" : "Verify"}
        </button>
    </div>
);

export default OtpField;
