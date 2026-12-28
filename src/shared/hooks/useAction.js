import toast from "react-hot-toast";
import useHandleErr from "./useHandleErr";

/**
 * Returns run(request, successMessage), which reports the outcome to the user
 * and resolves to true only when the request succeeded.
 */
export default function useAction() {
    const handleError = useHandleErr();

    return async (request, successMessage) => {
        try {
            await request();
            if (successMessage) toast.success(successMessage);
            return true;
        } catch (error) {
            handleError(error, "Something went wrong. Please try again.");
            return false;
        }
    };
}
