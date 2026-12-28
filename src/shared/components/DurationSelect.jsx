const OPTIONS = [
    ["overall", "All time"],
    ["This Week", "This week"],
    ["This Month", "This month"],
    ["This Year", "This year"],
];

const DurationSelect = ({ duration, onChange }) => (
    <select
        aria-label="Time period"
        value={duration}
        onChange={(e) => onChange(e.target.value)}
    >
        {OPTIONS.map(([value, label]) => (
            <option key={value} value={value}>
                {label}
            </option>
        ))}
    </select>
);

export default DurationSelect;
