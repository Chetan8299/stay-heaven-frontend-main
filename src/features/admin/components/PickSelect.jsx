/** A select that opens the chosen item instead of keeping it selected. */
const PickSelect = ({ label, items = [], getLabel, onPick }) => (
    <select
        aria-label={label}
        disabled={items.length === 0}
        value=""
        onChange={(e) => onPick(items.find((item) => item._id === e.target.value))}
    >
        <option value="" disabled>
            {label} ({items.length})
        </option>
        {items.map((item) => (
            <option key={item._id} value={item._id}>
                {getLabel(item)}
            </option>
        ))}
    </select>
);

export default PickSelect;
