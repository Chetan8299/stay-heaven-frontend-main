import { Link } from "react-router-dom";
import useNavbar from "@/shared/hooks/useNavbar";
import BrandMark from "@/shared/components/BrandMark";
import LoginLink from "@/shared/components/LoginLink";
import SiteMenu from "@/shared/components/SiteMenu";

const SiteHeader = ({ scrollTo, holdScroll }) => {
    const nav = useNavbar();

    const setMenu = (open) => {
        if (open === nav.menuOpen) return;
        nav.toggleMenu();
        holdScroll(open);
    };

    return (
        <>
            <header className="sh-top">
                <button
                    type="button"
                    className="sh-btn sh-btn-white"
                    aria-expanded={nav.menuOpen}
                    aria-controls="sh-menu"
                    onClick={() => setMenu(true)}
                >
                    <i className="sh-bars" />
                    Menu
                </button>
                <Link
                    to="/"
                    className="sh-logo"
                    aria-label="StayHeaven home"
                    onClick={() => scrollTo?.("top")}
                >
                    <BrandMark />
                    <span>stayheaven</span>
                </Link>
                {nav.isLoggedIn ? (
                    <Link to="/profile" className="sh-avatar" aria-label="Your profile">
                        <img src={nav.profileImage} alt="" />
                    </Link>
                ) : (
                    <LoginLink className="sh-btn sh-btn-pink">Log in</LoginLink>
                )}
            </header>
            <SiteMenu
                isOpen={nav.menuOpen}
                onClose={() => setMenu(false)}
                scrollTo={scrollTo}
                isLoggedIn={nav.isLoggedIn}
                isAdmin={nav.isAdmin && !nav.isBan}
                isSeller={nav.isSeller && !nav.isBan}
                canBecomeSeller={!nav.isSeller && !nav.isBan}
                onLogout={nav.logouthandler}
            />
        </>
    );
};

export default SiteHeader;
