import useBecomeSeller from "@/features/seller/hooks/useBecomeSeller";
import BecomeSellerForm from "@/features/seller/components/BecomeSellerForm";

const BecomeSeller = () => {
    const { sellerRequestMade, error, attachAadhar, attachPan, submitHandler } =
        useBecomeSeller();

    return (
        <div className="flex items-center justify-center min-h-screen bg-blue-50 py-10">
            <div className="bg-white shadow-lg rounded-lg w-full max-w-md p-8">
                {sellerRequestMade ? (
                    <>
                        <h1 className="text-2xl font-bold text-center text-green-700 mb-6">
                            Your Seller Request Has Been Made and is under Review <br />
                            Please wait for the Seller to approve your request
                        </h1>
                    </>
                ) : (
                    <>
                        <h1 className="text-2xl font-bold text-center text-green-700 mb-6">
                            Become a Seller
                        </h1>
                        <BecomeSellerForm
                            error={error}
                            attachAadhar={attachAadhar}
                            attachPan={attachPan}
                            onSubmit={submitHandler}
                        />
                    </>
                )}
            </div>
        </div>
    );
};

export default BecomeSeller;
