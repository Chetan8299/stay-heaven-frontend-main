/** "Apply Filters" button and search box. filters comes from useTableFilters. */
const TableToolbar = ({ filters, className = "", buttonClassName = "" }) => (
    <div
        className={`ml-4 mb-6 overflow-hidden flex max-md:flex-col-reverse max-md:items-center sm:justify-between max-md:ml-[-.5rem] ${className}`}
    >
        <button
            onClick={filters.open}
            className={`btn text-white max-sm:scale-75 bg-emerald-600 hover:bg-emerald-700 transition-colors duration-300 shadow-md ${buttonClassName}`}
        >
            Apply Filters
        </button>
        <label className="input input-bordered flex items-center max-sm:scale-75 gap-2 mr-6">
            <input
                value={filters.search}
                onChange={(e) => filters.setSearch(e.target.value)}
                type="text"
                className="grow"
                placeholder="Search"
            />
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 16 16"
                fill="currentColor"
                className="h-4 w-4 opacity-70"
            >
                <path
                    fillRule="evenodd"
                    d="M9.965 11.026a5 5 0 1 1 1.06-1.06l2.755 2.754a.75.75 0 1 1-1.06 1.06l-2.755-2.754ZM10.5 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z"
                    clipRule="evenodd"
                />
            </svg>
        </label>
    </div>
);

export default TableToolbar;
