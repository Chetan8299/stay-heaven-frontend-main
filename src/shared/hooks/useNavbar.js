import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { setUser, toggleLogin, updateUser } from "@/features/auth/state/userSlice";
import { logout } from "@/features/auth/services/authService";
import useAction from "./useAction";
import useSocketEvent from "./useSocketEvent";

export default function useNavbar() {
    const { isLoggedIn, userData: user } = useSelector((state) => state.user);
    const [menuOpen, setMenuOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [hasScrolled, setHasScrolled] = useState(false);
    const { pathname } = useLocation();
    const dispatch = useDispatch();
    const run = useAction();

    // Only the seller flags: the event has no populated hotels or orders.
    const updateSeller = ({ seller }) => {
        if (seller._id !== user._id) return;
        const { isCreator, sellerRequestMade } = seller;
        dispatch(updateUser({ isCreator, sellerRequestMade }));
    };
    useSocketEvent("seller_made", updateSeller);
    useSocketEvent("remove_creator", updateSeller);

    useEffect(() => {
        const handleScroll = () => setHasScrolled(window.scrollX <= 0);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const logouthandler = async () => {
        await run(async () => {
            await logout();
            dispatch(toggleLogin(false));
            dispatch(setUser({}));
        });
        window.location.href = "/";
    };

    return {
        isLoggedIn,
        isAdmin: user.isAdmin,
        isBan: user.isban,
        isSeller: user.isCreator,
        profileImage: user.avatar,
        fixed: pathname.split("/")[1] === "admin",
        isSticky: hasScrolled,
        menuOpen,
        dropdownOpen,
        toggleMenu: () => setMenuOpen((open) => !open),
        toggleDropdown: () => setDropdownOpen((open) => !open),
        logouthandler,
    };
}
