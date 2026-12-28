import { useNavigate } from "react-router-dom";
import useSocketEvent from "@/shared/hooks/useSocketEvent";

/** Leaves the seller area when an admin removes this seller. */
export default function useSellerAccess() {
    const navigate = useNavigate();
    useSocketEvent("remove_creator", () => navigate("/"));
}
