const DurationSelect = ({ duration, onChange }) => (
    <select
        className="border-2 w-full sm:w-48 md:w-56 mt-4 sm:mt-0 border-gray-400 rounded-md px-3 py-2 text-gray-600 hover:border-gray-800 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-green-400"
        name="filter"
        id="filter"
        value={duration}
        onChange={(e) => onChange(e.target.value)}
    >
        <option value="overall">Overall</option>
        <option value="This Week">This Week</option>
        <option value="This Month">This Month</option>
        <option value="This Year">This Year</option>
    </select>
);

export default DurationSelect;
