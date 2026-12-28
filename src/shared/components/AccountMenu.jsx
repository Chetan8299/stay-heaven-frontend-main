import { Link } from "react-router-dom";

const AccountMenu = ({
    profileImage,
    dropdownOpen,
    isAdmin,
    isBan,
    isSeller,
    logouthandler,
    toggleDropdown,
    toggleMenu,
}) => (
    <li className="navbar__username mr-2 mb-2" onClick={toggleDropdown}>
        <div className="flex gap-4">
            <img src={profileImage} alt="Profile" className="navbar__profile-image" />
        </div>
        {dropdownOpen && (
            <div className="navbar__dropdown">
                <button className="navbar__close" onClick={toggleMenu}>
                    ✖
                </button>
                <Link to="/profile">
                    <div>Profile</div>
                </Link>
                <Link to="/previousBookings">
                    <div>Previous Bookings</div>
                </Link>
                {isAdmin && !isBan && (
                    <Link to="/admin/dashboard">
                        <div>Admin Dashboard</div>
                    </Link>
                )}
                {isSeller && !isBan && (
                    <Link to={"/seller/dashboard"}>
                        <div>Seller Dashboard</div>
                    </Link>
                )}
                {!isSeller && !isBan && (
                    <Link to="/sellerForm">
                        <div>Become a Seller</div>
                    </Link>
                )}
                <div
                    onClick={logouthandler}
                    style={{
                        cursor: "pointer",
                        textAlign: "left",
                        marginLeft: "12px",
                        paddingBottom: "8px",
                    }}
                >
                    Logout
                </div>
            </div>
        )}
    </li>
);

export default AccountMenu;
