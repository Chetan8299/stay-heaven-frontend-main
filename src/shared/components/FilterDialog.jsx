import Dialog from "@/shared/components/Dialog";

/**
 * Filter choices for a table. filters comes from useTableFilters. Each group is
 * { title, name, options: [[value, label], ...] }, where name is the filter.
 */
const FilterDialog = ({ filters, groups }) => {
    if (!filters.isOpen) return null;

    return (
        <Dialog title="Filter" onClose={filters.close}>
            <form onSubmit={filters.apply}>
                {groups.map(({ title, name, options }) => (
                    <fieldset key={name} className="sh-choices">
                        <legend>{title}</legend>
                        {options.map(([value, label]) => (
                            <label key={value} className="sh-chip">
                                <input
                                    type="radio"
                                    className="sr-only"
                                    name={name}
                                    value={value}
                                    checked={filters.draft[name] === value}
                                    onChange={() => filters.choose(name, value)}
                                />
                                {label}
                            </label>
                        ))}
                    </fieldset>
                ))}
                <div className="sh-actions">
                    <button className="sh-btn">Show results</button>
                    <button
                        type="button"
                        className="sh-btn sh-btn-white"
                        onClick={filters.reset}
                    >
                        Clear all
                    </button>
                </div>
            </form>
        </Dialog>
    );
};

export default FilterDialog;
