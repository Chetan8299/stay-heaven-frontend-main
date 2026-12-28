import { useDispatch, useSelector } from "react-redux";
import { setUsers, updateUser } from "@/features/admin/state/adminSlice";
import * as adminService from "@/features/admin/services/adminService";
import useAction from "@/shared/hooks/useAction";
import useLoad from "@/shared/hooks/useLoad";
import useSocketEvent from "@/shared/hooks/useSocketEvent";

export default function useSellerRequests() {
    const users = useSelector((state) => state.admin.users);
    const dispatch = useDispatch();
    const run = useAction();

    const loadUsers = async () => {
        dispatch(setUsers(await adminService.getUsers()));
    };
    const { isLoading } = useLoad(loadUsers);

    // The event leaves out the ID documents, so load them from the admin API.
    useSocketEvent("seller_request_made", () => run(loadUsers));
    useSocketEvent("rejected_seller", ({ seller }) =>
        dispatch(updateUser({ id: seller._id, changes: { sellerRequestMade: false } })),
    );

    const approveSeller = async (id) => {
        const approved = await run(
            () => adminService.makeSeller(id),
            "Seller Approved Successfully",
        );
        if (approved) dispatch(updateUser({ id, changes: { isCreator: true } }));
    };

    const rejectSeller = async (id) => {
        const rejected = await run(
            () => adminService.rejectSeller(id),
            "Seller Rejected Successfully",
        );
        if (rejected) {
            dispatch(updateUser({ id, changes: { sellerRequestMade: false } }));
        }
    };

    return {
        isLoading,
        users: users.filter((user) => user.sellerRequestMade && !user.isCreator),
        approveSeller,
        rejectSeller,
    };
}
