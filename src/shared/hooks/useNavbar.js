import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setUser, toggleLogin, updateUser } from "@/features/auth/state/userSlice";
import { logout } from "@/features/auth/services/authService";
import useAction from "./useAction";
import useLiveEvent from "./useLiveEvent";

export default function useNavbar() {
    const { isLoggedIn, userData: user } = useSelector((state) => state.user);
    const [menuOpen, setMenuOpen] = useState(false);
    const dispatch = useDispatch();
    const run = useAction();

    // Only the seller flags: the event has no populated hotels or orders.
    const updateSeller = ({ seller }) => {
        if (seller._id !== user._id) return;
        const { isCreator, sellerRequestMade } = seller;
        dispatch(updateUser({ isCreator, sellerRequestMade }));
    };
    useLiveEvent("seller_made", updateSeller);
    useLiveEvent("remove_creator", updateSeller);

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
        menuOpen,
        toggleMenu: () => setMenuOpen((open) => !open),
        logouthandler,
    };
}
