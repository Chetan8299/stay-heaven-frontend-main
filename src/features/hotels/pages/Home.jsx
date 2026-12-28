import useHome from "@/features/hotels/hooks/useHome";
import "./Home.css";
import AllCitiesModal from "@/features/hotels/components/AllCitiesModal";
import CityGrid from "@/features/hotels/components/CityGrid";
import HomePagination from "@/features/hotels/components/HomePagination";
import HomeSearchBar from "@/features/hotels/components/HomeSearchBar";
import HotelCard from "@/features/hotels/components/HotelCard";
import Preloader from "@/shared/components/Preloader";

const Home = () => {
    const {
        isLoading,
        searchTerm,
        searchFor,
        currentHotels,
        openHotel,
        totalPages,
        currentPage,
        showAllCities,
        setSearchTerm,
        toggleShowAllCities,
        handlePageChange,
    } = useHome();

    if (isLoading) return <Preloader />;

    return (
        <>
            <div className="landing">
                <HomeSearchBar
                    searchTerm={searchTerm}
                    setSearchTerm={setSearchTerm}
                    onSearch={searchFor}
                />
                <CityGrid
                    onSelect={searchFor}
                    toggleShowAllCities={toggleShowAllCities}
                />
                <div className="landing__grid-container">
                    <div className="landing__grid">
                        {currentHotels?.map((hotel) => (
                            <HotelCard
                                key={hotel._id}
                                openHotel={openHotel}
                                hotel={hotel}
                            />
                        ))}
                    </div>

                    {totalPages > 1 && (
                        <HomePagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            handlePageChange={handlePageChange}
                        />
                    )}
                </div>
            </div>
            {showAllCities && (
                <AllCitiesModal
                    toggleShowAllCities={toggleShowAllCities}
                    onSelect={searchFor}
                />
            )}
        </>
    );
};

export default Home;
