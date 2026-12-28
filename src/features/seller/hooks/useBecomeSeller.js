import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateUser } from "@/features/auth/state/userSlice";
import { requestSellerAccess } from "@/features/seller/services/sellerService";
import checkPdf from "@/shared/lib/checkPdf";
import uploadFile from "@/shared/services/uploadFile";
import useAction from "@/shared/hooks/useAction";
import useLiveEvent from "@/shared/hooks/useLiveEvent";

export default function useBecomeSeller() {
    const { isLoggedIn, userData: user } = useSelector((state) => state.user);
    const [aadharFile, setAadharFile] = useState(null);
    const [panFile, setPanFile] = useState(null);
    const [error, setError] = useState(null);
    const [isSending, setIsSending] = useState(false);
    const dispatch = useDispatch();
    const run = useAction();

    const updateRequest = ({ seller }) => {
        if (seller._id !== user._id) return;
        dispatch(updateUser({ sellerRequestMade: seller.sellerRequestMade }));
    };
    useLiveEvent("rejected_seller", updateRequest);
    useLiveEvent("seller_request_made", updateRequest);

    const attach = (setFile) => (e) => {
        const file = e.target.files[0];
        if (!file) return; // closed the file window without choosing
        const problem = checkPdf(file);
        setError(problem);
        setFile(problem ? null : file);
    };

    const submitHandler = async (e) => {
        e.preventDefault();
        setError(null);
        const address = new FormData(e.target).get("address");
        if (!aadharFile || !panFile) {
            setError("Please attach both documents.");
            return;
        }
        setIsSending(true);
        const sent = await run(async () => {
            const aadhaar = await uploadFile(aadharFile);
            const pan = await uploadFile(panFile);
            await requestSellerAccess({ address, aadhaar, pan });
        });
        setIsSending(false);
        if (sent) dispatch(updateUser({ sellerRequestMade: true }));
    };

    return {
        isLoggedIn,
        isSeller: user.isCreator,
        isSending,
        aadharFile,
        panFile,
        sellerRequestMade: user.sellerRequestMade,
        error,
        attachAadhar: attach(setAadharFile),
        attachPan: attach(setPanFile),
        submitHandler,
    };
}
