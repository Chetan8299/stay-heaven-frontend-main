import SearchFilters from "@/features/hotels/components/SearchFilters";
import SearchPagination from "@/features/hotels/components/SearchPagination";
import SearchResults from "@/features/hotels/components/SearchResults";
import StaySearchForm from "@/features/hotels/components/StaySearchForm";
import { sortOptions } from "@/features/hotels/data/sortOptions";
import useSearch from "@/features/hotels/hooks/useSearch";
import PopHeading from "@/shared/components/PopHeading";
import SitePage from "@/shared/components/SitePage";
import useSiteMotion from "@/shared/hooks/useSiteMotion";
import "./Search.css";

const Search = () => {
    const search = useSearch();
    const motion = useSiteMotion();
    const { filterCount } = search;

    return (
        <SitePage motion={motion}>
            <section className="sh-page-top sh-search-top">
                <div className="sh-in">
                    <PopHeading as="h1">Pick a door</PopHeading>
                    <StaySearchForm
                        value={search.term}
                        onChange={search.setTerm}
                        onSearch={search.searchFor}
                    />
                </div>
            </section>
            <section id="results" className="sh-band sh-scallop sh-results">
                <div className="sh-in sh-results-layout">
                    <div>
                        <button
                            type="button"
                            className="sh-btn sh-filters-toggle"
                            aria-expanded={search.filtersOpen}
                            aria-controls="filters"
                            onClick={search.toggleFilters}
                        >
                            Filters{filterCount > 0 && ` (${filterCount})`}
                        </button>
                        <aside
                            id="filters"
                            aria-label="Filters"
                            className={`sh-filters ${search.filtersOpen ? "is-open" : ""}`}
                        >
                            <SearchFilters {...search.filterProps} />
                            {filterCount > 0 && (
                                <button
                                    type="button"
                                    className="sh-text-btn"
                                    onClick={search.clearAll}
                                >
                                    Clear everything
                                </button>
                            )}
                        </aside>
                    </div>
                    <div>
                        <div className="sh-results-bar">
                            <h2 aria-live="polite">
                                {search.isLoading ? "Looking..." : search.resultText}
                            </h2>
                            <select
                                aria-label="Order"
                                value={search.sortOption}
                                onChange={(e) => search.setSortOption(e.target.value)}
                            >
                                {sortOptions.map(({ value, label }) => (
                                    <option key={value} value={value}>
                                        {label}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <SearchResults
                            stays={search.stays}
                            isFirst={search.isFirst}
                            isLoading={search.isLoading}
                            failed={search.failed}
                            retry={search.retry}
                            clearAll={search.clearAll}
                        />
                        {search.totalPages > 1 && !search.failed && (
                            <SearchPagination
                                currentPage={search.currentPage}
                                totalPages={search.totalPages}
                                onChange={(page) => {
                                    search.setCurrentPage(page);
                                    motion.scrollTo("results");
                                }}
                            />
                        )}
                    </div>
                </div>
            </section>
        </SitePage>
    );
};

export default Search;
