import FileField from "@/shared/components/FileField";
import TextField from "@/shared/components/TextField";

const BecomeSellerForm = ({
    error,
    aadharFile,
    panFile,
    attachAadhar,
    attachPan,
    isSending,
    submitHandler,
}) => (
    <form className="sh-card sh-hotel-form" onSubmit={submitHandler}>
        <TextField
            id="address"
            name="address"
            label="Home address"
            autoComplete="street-address"
            required
        />
        <FileField
            label="Attach Aadhaar card"
            file={aadharFile}
            onChange={attachAadhar}
        />
        <FileField label="Attach PAN card" file={panFile} onChange={attachPan} />
        {error && (
            <p className="sh-problem" role="alert">
                {error}
            </p>
        )}
        <button className="sh-btn" disabled={isSending}>
            {isSending ? "Sending..." : "Send request"}
        </button>
        <p className="sh-hint">Turned down before? You can apply again here.</p>
    </form>
);

export default BecomeSellerForm;
