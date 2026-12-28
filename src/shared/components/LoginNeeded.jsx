import { PINK } from "@/shared/art/shapes";
import { keyArt } from "@/shared/art/steps";
import LoginLink from "@/shared/components/LoginLink";
import MessagePage from "@/shared/components/MessagePage";

/** Shown to visitors who aren't logged in, on pages about their account. */
const LoginNeeded = ({ text }) => (
    <MessagePage title="Key first, please" text={text} color={PINK} art={keyArt}>
        <LoginLink className="sh-btn">Log in</LoginLink>
    </MessagePage>
);

export default LoginNeeded;
