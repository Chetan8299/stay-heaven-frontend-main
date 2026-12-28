import { Link } from "react-router-dom";
import useNavbar from "@/shared/hooks/useNavbar";
import BrandMark from "./BrandMark";
import HomeMenu from "./HomeMenu";

const HomeHeader = ({ scrollTo, holdScroll }) => {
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
                <button
                    type="button"
                    className="sh-logo"
                    aria-label="StayHeaven, back to top"
                    onClick={() => scrollTo("top")}
                >
                    <BrandMark />
                    <span>stayheaven</span>
                </button>
                {nav.isLoggedIn ? (
                    <Link to="/profile" className="sh-avatar" aria-label="Your profile">
                        <img src={nav.profileImage} alt="" />
                    </Link>
                ) : (
                    <Link to="/login" className="sh-btn sh-btn-pink">
                        Log in
                    </Link>
                )}
            </header>
            <HomeMenu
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

export default HomeHeader;
