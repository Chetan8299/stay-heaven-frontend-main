import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addUser, setUsers, updateUser } from "@/features/admin/state/adminSlice";
import {
    banUser,
    getUsers,
    makeAdmin,
    makeSeller,
    removeAdmin,
    removeSeller,
    unbanUser,
} from "@/features/admin/services/adminService";
import { matchesSearch } from "@/shared/lib/tableFilters";
import useAction from "@/shared/hooks/useAction";
import useLoad from "@/shared/hooks/useLoad";
import useSocketEvent from "@/shared/hooks/useSocketEvent";
import useTableFilters from "@/shared/hooks/useTableFilters";

// For each yes/no column: [request, success message] to turn it on and off.
const FLAG_ACTIONS = {
    isAdmin: {
        on: [makeAdmin, "User Made Admin Successfully"],
        off: [removeAdmin, "User Removed Admin Successfully"],
    },
    isCreator: {
        on: [makeSeller, "User Made Seller Successfully"],
        off: [removeSeller, "User Removed Seller Successfully"],
    },
    isban: {
        on: [banUser, "User Banned Successfully"],
        off: [unbanUser, "User Unbanned Successfully"],
    },
};

const FLAGS = Object.keys(FLAG_ACTIONS);

export default function useAdminUsers() {
    const users = useSelector((state) => state.admin.users);
    // { type: "receivedOrder" | "hotel" | "pastBooking", item }
    const [details, setDetails] = useState(null);
    const filters = useTableFilters();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const run = useAction();

    const { isLoading } = useLoad(async () => {
        dispatch(setUsers(await getUsers()));
    });

    useSocketEvent("user_is_created", ({ user }) => dispatch(addUser(user)));

    const setFlag = async (id, flag, value) => {
        const [request, message] = FLAG_ACTIONS[flag][value ? "on" : "off"];
        const saved = await run(() => request(id), message);
        if (saved) dispatch(updateUser({ id, changes: { [flag]: value } }));
    };

    const visibleUsers = users.filter(
        (user) =>
            FLAGS.every(
                (flag) =>
                    !filters.applied[flag] ||
                    String(Boolean(user[flag])) === filters.applied[flag],
            ) &&
            matchesSearch(filters.search, [user.username, user.email, user.fullName]),
    );

    return {
        isLoading,
        filters,
        users: visibleUsers,
        setFlag,
        details,
        showDetails: (type, item) => item && setDetails({ type, item }),
        openHotel: (id) => navigate(`/hotel/${id}`),
        closeDetails: () => setDetails(null),
    };
}
