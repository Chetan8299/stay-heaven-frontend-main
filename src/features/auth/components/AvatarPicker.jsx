import { Camera } from "lucide-react";

const AvatarPicker = ({ preview, onChange }) => (
    <label className="sh-avatar-pick">
        <span className="sh-portrait">
            {preview ? <img src={preview} alt="" /> : <Camera size={30} />}
        </span>
        {preview ? "Change your photo" : "Add a photo of you"}
        <input type="file" className="sr-only" accept="image/*" onChange={onChange} />
    </label>
);

export default AvatarPicker;
