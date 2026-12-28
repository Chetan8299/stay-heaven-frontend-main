import { Link } from "react-router-dom";
import { SKY } from "@/shared/art/shapes";
import { searchArt } from "@/shared/art/steps";
import MessagePage from "@/shared/components/MessagePage";

const NotFound = () => (
    <MessagePage
        title="No such door"
        text="We looked down every corridor, but this page isn't here."
        color={SKY}
        art={searchArt}
    >
        <Link to="/" className="sh-btn">
            Back to the lobby
        </Link>
        <Link to="/search" className="sh-btn sh-btn-white">
            Find a stay
        </Link>
    </MessagePage>
);

export default NotFound;
