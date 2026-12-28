import useSearch from "@/features/hotels/hooks/useSearch";
import {
    Content,
    ResultsGrid,
    SearchResults,
    Wrapper,
} from "@/features/hotels/components/Search.styles";
import SearchControls from "@/features/hotels/components/SearchControls";
import SearchPagination from "@/features/hotels/components/SearchPagination";
import SearchResultCard from "@/features/hotels/components/SearchResultCard";
import Preloader from "@/shared/components/Preloader";

const Search = () => {
    const {
        isLoading,
        search,
        filterHandler,
        filterOpen,
        priceRange,
        features,
        sortOption,
        resetHandler,
        currentHotels,
        openHotel,
        totalPages,
        currentPage,
        setSearch,
        toggleFilter,
        setPriceRange,
        handleFeatureChange,
        setSortOption,
        handlePageChange,
    } = useSearch();

    if (isLoading) return <Preloader />;

    return (
        <div className="">
            <Wrapper>
                <Content>
                    <SearchResults>
                        <SearchControls
                            search={search}
                            filterHandler={filterHandler}
                            filterOpen={filterOpen}
                            priceRange={priceRange}
                            features={features}
                            sortOption={sortOption}
                            resetHandler={resetHandler}
                            setSearch={setSearch}
                            toggleFilter={toggleFilter}
                            setPriceRange={setPriceRange}
                            handleFeatureChange={handleFeatureChange}
                            setSortOption={setSortOption}
                        />
                        <ResultsGrid className="results-grid">
                            {currentHotels?.map((hotel) => (
                                <SearchResultCard
                                    key={hotel._id}
                                    hotel={hotel}
                                    openHotel={openHotel}
                                />
                            ))}
                        </ResultsGrid>

                        {/* Pagination Controls */}
                        {totalPages > 1 && (
                            <SearchPagination
                                currentPage={currentPage}
                                totalPages={totalPages}
                                handlePageChange={handlePageChange}
                            />
                        )}
                    </SearchResults>
                </Content>
            </Wrapper>
        </div>
    );
};

export default Search;
