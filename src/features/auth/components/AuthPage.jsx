import { Link } from "react-router-dom";
import { facadeArt } from "@/shared/art/buildings";
import Art from "@/shared/components/Art";
import BrandMark from "@/shared/components/BrandMark";
import PopHeading from "@/shared/components/PopHeading";
import useSiteMotion from "@/shared/hooks/useSiteMotion";
import "@/shared/styles/site.css";
import "./AuthPage.css";

/** A form next to a hotel front. facade picks which hotel. */
const AuthPage = ({ title, text, facade, children }) => {
    const { rootRef } = useSiteMotion();

    return (
        <main className="sh sh-auth" ref={rootRef}>
            <div className="sh-auth-side">
                <Link to="/" className="sh-logo" aria-label="StayHeaven home">
                    <BrandMark />
                    <span>stayheaven</span>
                </Link>
                <div className="sh-auth-form">
                    <PopHeading as="h1">{title}</PopHeading>
                    {text && <p className="sh-lead">{text}</p>}
                    {children}
                </div>
            </div>
            <Art
                markup={facadeArt(facade)}
                viewBox="0 0 330 330"
                preserveAspectRatio="xMidYMax slice"
            />
        </main>
    );
};

export default AuthPage;
