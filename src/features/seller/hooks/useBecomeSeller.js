import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { updateUser } from "@/features/auth/state/userSlice";
import { requestSellerAccess } from "@/features/seller/services/sellerService";
import checkPdf from "@/shared/lib/checkPdf";
import uploadFile from "@/shared/services/uploadFile";
import useAction from "@/shared/hooks/useAction";
import useSocketEvent from "@/shared/hooks/useSocketEvent";

export default function useBecomeSeller() {
    const user = useSelector((state) => state.user.userData);
    const [aadharFile, setAadharFile] = useState(null);
    const [panFile, setPanFile] = useState(null);
    const [error, setError] = useState(null);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const run = useAction();

    const updateRequest = ({ seller }) => {
        if (seller._id !== user._id) return;
        dispatch(updateUser({ sellerRequestMade: seller.sellerRequestMade }));
    };
    useSocketEvent("rejected_seller", updateRequest);
    useSocketEvent("seller_request_made", updateRequest);
    useSocketEvent("seller_made", ({ seller }) => {
        if (seller._id === user._id) navigate("/");
    });

    const attach = (setFile) => (e) => {
        const file = e.target.files[0];
        const problem = checkPdf(file);
        setError(problem);
        setFile(problem ? null : file);
    };

    const submitHandler = async (e) => {
        e.preventDefault();
        setError(null);
        const address = new FormData(e.target).get("address");
        if (!aadharFile || !panFile) {
            setError("Both Aadhar and Pan PDF files are required.");
            return;
        }
        const sent = await run(async () => {
            const aadhaar = await uploadFile(aadharFile);
            const pan = await uploadFile(panFile);
            await requestSellerAccess({ address, aadhaar, pan });
        });
        if (sent) dispatch(updateUser({ sellerRequestMade: true }));
        else setError("Failed to submit the form. Please try again.");
    };

    return {
        sellerRequestMade: user.sellerRequestMade,
        error,
        attachAadhar: attach(setAadharFile),
        attachPan: attach(setPanFile),
        submitHandler,
    };
}
