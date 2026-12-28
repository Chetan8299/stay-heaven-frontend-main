import { FilterButton, SearchBar } from "@/features/hotels/components/Search.styles";
import SearchFilters from "@/features/hotels/components/SearchFilters";

const SearchControls = ({
    search,
    filterHandler,
    filterOpen,
    priceRange,
    features,
    sortOption,
    resetHandler,
    setSearch,
    toggleFilter,
    setPriceRange,
    handleFeatureChange,
    setSortOption,
}) => (
    <SearchBar style={{ marginTop: "9vh", position: "relative" }}>
        <input
            type="text"
            placeholder="Search Destination/Hotel"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
        />
        <button className="search" onClick={filterHandler}>
            Search
        </button>
        <FilterButton onClick={toggleFilter}>Filter</FilterButton>
        {filterOpen && (
            <SearchFilters
                priceRange={priceRange}
                features={features}
                sortOption={sortOption}
                filterHandler={filterHandler}
                resetHandler={resetHandler}
                toggleFilter={toggleFilter}
                setPriceRange={setPriceRange}
                handleFeatureChange={handleFeatureChange}
                setSortOption={setSortOption}
            />
        )}
    </SearchBar>
);

export default SearchControls;
