import { SlidersHorizontal } from "lucide-react";

/** A table's search box and filter button. filters comes from useTableFilters. */
const TableToolbar = ({ filters, placeholder }) => (
    <div className="sh-tools">
        <div className="sh-field">
            <input
                type="search"
                aria-label="Search"
                placeholder={placeholder}
                value={filters.search}
                onChange={(e) => filters.setSearch(e.target.value)}
            />
        </div>
        <button type="button" className="sh-btn" onClick={filters.open}>
            <SlidersHorizontal size={20} strokeWidth={3} aria-hidden="true" />
            Filter{filters.count > 0 && ` (${filters.count})`}
        </button>
    </div>
);

export default TableToolbar;
