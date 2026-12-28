import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

const PasswordField = ({ id, label, children, ...input }) => {
    const [isShown, setIsShown] = useState(false);
    const Icon = isShown ? EyeOff : Eye;

    return (
        <div className="sh-field">
            <label htmlFor={id}>{label}</label>
            <div className="sh-password">
                <input id={id} type={isShown ? "text" : "password"} {...input} />
                <button
                    type="button"
                    aria-label={isShown ? "Hide password" : "Show password"}
                    onClick={() => setIsShown(!isShown)}
                >
                    <Icon size={22} />
                </button>
            </div>
            {children}
        </div>
    );
};

export default PasswordField;
