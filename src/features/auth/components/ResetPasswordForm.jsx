import {
    Form,
    Input,
    SubmitButton,
} from "@/features/auth/components/ResetPassword.styles";

const ResetPasswordForm = ({
    newPassword,
    confirmPassword,
    handleSubmit,
    setNewPassword,
    setConfirmPassword,
}) => (
    <Form onSubmit={handleSubmit}>
        <Input
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
        />
        <Input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
        />
        <SubmitButton type="submit">Submit</SubmitButton>
    </Form>
);

export default ResetPasswordForm;
