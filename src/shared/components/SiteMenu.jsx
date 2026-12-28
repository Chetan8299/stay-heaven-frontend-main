import { Link } from "react-router-dom";
import useOverlayKeys from "@/shared/hooks/useOverlayKeys";
import LoginLink from "@/shared/components/LoginLink";
import SectionLink from "@/shared/components/SectionLink";
import { sections } from "@/shared/data/sections";

const SiteMenu = ({
    isOpen,
    onClose,
    scrollTo,
    isLoggedIn,
    isAdmin,
    isSeller,
    canBecomeSeller,
    onLogout,
}) => {
    const closeRef = useOverlayKeys(isOpen, onClose);

    return (
        <nav
            id="sh-menu"
            className={`sh-menu ${isOpen ? "is-open" : ""}`}
            aria-label="Main"
            data-lenis-prevent
            data-overlay
        >
            <button type="button" ref={closeRef} className="sh-btn" onClick={onClose}>
                Close
            </button>
            <div className="sh-menu-main">
                {sections.map(({ id, label }) => (
                    <SectionLink key={id} id={id} scrollTo={scrollTo} onClick={onClose}>
                        {label}
                    </SectionLink>
                ))}
            </div>
            <div className="sh-menu-account" onClick={onClose}>
                {isLoggedIn ? (
                    <>
                        <Link to="/profile">Profile</Link>
                        <Link to="/previousBookings">Your bookings</Link>
                        {isAdmin && <Link to="/admin/dashboard">Admin dashboard</Link>}
                        {isSeller && (
                            <Link to="/seller/dashboard">Seller dashboard</Link>
                        )}
                        {canBecomeSeller && (
                            <Link to="/sellerForm">Become a seller</Link>
                        )}
                        <button type="button" onClick={onLogout}>
                            Log out
                        </button>
                    </>
                ) : (
                    <>
                        <LoginLink>Log in</LoginLink>
                        <Link to="/signup">Sign up</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default SiteMenu;
