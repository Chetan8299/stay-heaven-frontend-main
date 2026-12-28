import { useNavigate } from "react-router-dom";
import useLiveEvent from "@/shared/hooks/useLiveEvent";

/** Leaves the seller area when an admin removes this seller. */
export default function useSellerAccess() {
    const navigate = useNavigate();
    useLiveEvent("remove_creator", () => navigate("/"));
}
