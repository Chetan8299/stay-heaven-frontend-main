const HomeSearchBar = ({ searchTerm, setSearchTerm, onSearch }) => (
    <div
        className="landing__search-container"
        style={{
            marginTop: "5rem",
        }}
    >
        <input
            onChange={(e) => setSearchTerm(e.target.value)}
            type="text"
            className="landing__search-input"
            placeholder="Search Destination/Hotel"
        />
        <button
            className="landing__search-button"
            onClick={() => onSearch(searchTerm)}
            style={{
                padding: window.innerWidth < 768 ? "0.45rem 0.75rem" : "",
            }}
        >
            Search
        </button>
    </div>
);

export default HomeSearchBar;
