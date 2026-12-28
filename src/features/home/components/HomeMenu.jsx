import { Link } from "react-router-dom";
import useMenuKeys from "@/features/home/hooks/useMenuKeys";
import { sections } from "@/features/home/data/sections";

const HomeMenu = ({
    isOpen,
    onClose,
    scrollTo,
    isLoggedIn,
    isAdmin,
    isSeller,
    canBecomeSeller,
    onLogout,
}) => {
    const closeRef = useMenuKeys(isOpen, onClose);

    const openSection = (id) => {
        onClose();
        scrollTo(id);
    };

    return (
        <nav
            id="sh-menu"
            className={`sh-menu ${isOpen ? "is-open" : ""}`}
            aria-label="Main"
            data-lenis-prevent
        >
            <button type="button" ref={closeRef} className="sh-btn" onClick={onClose}>
                Close
            </button>
            <div className="sh-menu-main">
                {sections.map(({ id, label }) => (
                    <button type="button" key={id} onClick={() => openSection(id)}>
                        {label}
                    </button>
                ))}
            </div>
            <div className="sh-menu-account">
                {isLoggedIn ? (
                    <>
                        <Link to="/profile">Profile</Link>
                        <Link to="/previousBookings">Previous bookings</Link>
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
                        <Link to="/login">Log in</Link>
                        <Link to="/signup">Sign up</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default HomeMenu;
