const FIELDS = [
    { name: "firstName", label: "First name", type: "text" },
    { name: "lastName", label: "Last name", type: "text" },
    { name: "phoneNumber", label: "Phone number", type: "tel", maxLength: 10 },
];

const GuestFields = ({ guest, index, canRemove, onChange, onRemove }) => (
    <fieldset className="sh-guest">
        <legend>Guest {index + 1}</legend>
        {FIELDS.map(({ name, label, ...input }) => (
            <label key={name} className="sh-field" htmlFor={`guest-${index}-${name}`}>
                {label}
                <input
                    id={`guest-${index}-${name}`}
                    value={guest[name] ?? ""}
                    onChange={(e) => onChange(index, name, e.target.value)}
                    {...input}
                />
            </label>
        ))}
        {canRemove && (
            <button
                type="button"
                className="sh-text-btn"
                aria-label={`Remove guest ${index + 1}`}
                onClick={() => onRemove(index)}
            >
                Remove
            </button>
        )}
    </fieldset>
);

export default GuestFields;
