/** A select that opens the chosen item instead of keeping it selected. */
const PickSelect = ({
    placeholder,
    items,
    getLabel = (item) => item._id,
    onPick,
    disabled = false,
}) => (
    <select
        disabled={disabled}
        className="text-sm text-gray-500 bg-amber-50 border border-amber-200 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-amber-200 disabled:opacity-50"
        value=""
        onChange={(e) => onPick(items.find((item) => item._id === e.target.value))}
    >
        <option value="" disabled>
            {placeholder}
        </option>
        {items?.map((item) => (
            <option key={item._id} value={item._id}>
                {getLabel(item)}
            </option>
        ))}
    </select>
);

export default PickSelect;
