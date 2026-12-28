import { Paperclip } from "lucide-react";

/** A button that picks a PDF, with the chosen file's name beside it. */
const FileField = ({ label, file, onChange }) => (
    <div className="sh-file">
        <label className="sh-btn sh-btn-pink">
            <Paperclip size={20} strokeWidth={3} aria-hidden="true" />
            {label}
            <input
                type="file"
                className="sr-only"
                accept="application/pdf"
                onChange={onChange}
            />
        </label>
        <span>{file ? file.name : "PDF, up to 5 MB"}</span>
    </div>
);

export default FileField;
