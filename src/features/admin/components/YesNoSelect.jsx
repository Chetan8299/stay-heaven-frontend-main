const YesNoSelect = ({ value, onChange }) => (
    <select
        className="text-sm text-gray-500 bg-amber-50 border border-amber-200 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-amber-200"
        value={value ? "yes" : "no"}
        onChange={(e) => onChange(e.target.value === "yes")}
    >
        <option value="yes">Yes</option>
        <option value="no">No</option>
    </select>
);

export default YesNoSelect;
