/**
 * Filter choices for a table. filters comes from useTableFilters. Each group is
 * { title, name, options: [[value, label], ...] }, where name is the filter.
 */
const FilterDialog = ({ filters, groups }) => {
    if (!filters.isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 transition-opacity duration-300 ease-in-out">
            <div className="bg-white rounded-lg shadow-xl p-6 m-4 max-w-xl w-full max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-semibold text-emerald-700">Filters</h2>
                    <button
                        className="text-gray-500 hover:text-gray-700"
                        onClick={filters.close}
                    >
                        ✕
                    </button>
                </div>
                <form onSubmit={filters.apply} className="space-y-6">
                    {groups.map(({ title, name, options }) => (
                        <div key={options[0][0] + name} className="space-y-4">
                            {title && (
                                <h3 className="text-lg font-medium text-gray-900">
                                    {title}
                                </h3>
                            )}
                            <div className="space-y-2">
                                {options.map(([value, label]) => (
                                    <label
                                        key={value}
                                        className="inline-flex items-center mr-2"
                                    >
                                        <input
                                            type="radio"
                                            name={name}
                                            value={value}
                                            checked={filters.draft[name] === value}
                                            onChange={() => filters.choose(name, value)}
                                            className="form-radio text-emerald-600"
                                        />
                                        <span className="ml-2">{label}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    ))}
                    <div className="flex space-x-4">
                        <button
                            type="submit"
                            className="px-4 py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transition-colors duration-300"
                        >
                            Apply
                        </button>
                        <button
                            onClick={filters.reset}
                            type="button"
                            className="px-4 py-2 bg-white text-emerald-600 border border-emerald-600 rounded-md hover:bg-emerald-50 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transition-colors duration-300"
                        >
                            Reset
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default FilterDialog;
