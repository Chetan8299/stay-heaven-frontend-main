import useNavbar from "@/shared/hooks/useNavbar";
import "./Navbar.css";
import { Link } from "react-router-dom";
import logo from "@/shared/assets/logo.png";
import AccountMenu from "@/shared/components/AccountMenu";
import GuestLinks from "@/shared/components/GuestLinks";

const Navbar = () => {
    const {
        fixed,
        isSticky,
        menuOpen,
        isLoggedIn,
        profileImage,
        dropdownOpen,
        isAdmin,
        isBan,
        isSeller,
        logouthandler,
        toggleDropdown,
        toggleMenu,
    } = useNavbar();

    return (
        <nav
            className={`navbar ${fixed ? "fixed top-0 left-0 w-full z-10" : ""} ${
                isSticky ? "" : "sticky"
            }`}
        >
            <div className="navbar__logo">
                <Link to="/">
                    <img src={logo} alt="StayHeaven Logo" />
                </Link>
            </div>
            <ul
                className={`navbar__links ${menuOpen ? "active" : ""}`}
                style={{
                    marginTop: "0.5rem",
                }}
            >
                {isLoggedIn ? (
                    <AccountMenu
                        profileImage={profileImage}
                        dropdownOpen={dropdownOpen}
                        isAdmin={isAdmin}
                        isBan={isBan}
                        isSeller={isSeller}
                        logouthandler={logouthandler}
                        toggleDropdown={toggleDropdown}
                        toggleMenu={toggleMenu}
                    />
                ) : (
                    <GuestLinks toggleMenu={toggleMenu} />
                )}
            </ul>
            {/* Only show hamburger when user is NOT logged in */}
        </nav>
    );
};

export default Navbar;
