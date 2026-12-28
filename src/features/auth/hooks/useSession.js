import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { setUser, toggleLogin } from "@/features/auth/state/userSlice";
import { getCurrentUser } from "@/features/auth/services/authService";

/** Loads the logged-in user before the app is shown. */
export default function useSession() {
    const [isLoading, setIsLoading] = useState(true);
    const dispatch = useDispatch();

    useEffect(() => {
        getCurrentUser()
            .then((user) => {
                dispatch(setUser(user));
                dispatch(toggleLogin(true));
            })
            .catch(() => {}) // Not logged in.
            .finally(() => setIsLoading(false));
    }, [dispatch]);

    return { isLoading };
}
