const ROLES = [
    ["isAdmin", "Admin"],
    ["isCreator", "Seller"],
    ["isban", "Banned"],
];

/** Ticks for what a user is. Ticking one changes it straight away. */
const UserRoles = ({ user, setFlag }) => (
    <div className="sh-checks">
        {ROLES.map(([flag, label]) => (
            <label key={flag}>
                <input
                    type="checkbox"
                    checked={Boolean(user[flag])}
                    onChange={(e) => setFlag(user._id, flag, e.target.checked)}
                />
                {label}
            </label>
        ))}
    </div>
);

export default UserRoles;
