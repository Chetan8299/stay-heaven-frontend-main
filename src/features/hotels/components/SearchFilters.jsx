import ReactSlider from "react-slider";
import FacilityCheckboxes from "@/features/hotels/components/FacilityCheckboxes";
import {
    CheckboxContainer,
    CheckboxLabel,
    CloseButton,
    FilterBox,
    FilterSection,
    HiddenCheckbox,
    PriceRange,
} from "@/features/hotels/components/Search.styles";

const SearchFilters = ({
    priceRange,
    features,
    sortOption,
    filterHandler,
    resetHandler,
    toggleFilter,
    setPriceRange,
    handleFeatureChange,
    setSortOption,
}) => (
    <FilterBox>
        <CloseButton onClick={toggleFilter}>×</CloseButton>
        <h3>Filter Options</h3>
        <FilterSection>
            <label>Price Range:</label>
            <ReactSlider
                className="horizontal-slider"
                thumbClassName="example-thumb"
                trackClassName="example-track"
                value={priceRange}
                min={0}
                max={50000}
                step={1000}
                onChange={(value) => setPriceRange(value)}
            />
            <PriceRange>
                <span>₹{priceRange[0]}</span>
                <span>₹{priceRange[1]}</span>
            </PriceRange>
        </FilterSection>
        <FilterSection>
            <FacilityCheckboxes
                styles={{ CheckboxContainer, CheckboxLabel, HiddenCheckbox }}
                isChecked={(name) => features[name]}
                onChange={handleFeatureChange}
            />
        </FilterSection>
        <FilterSection>
            <label>Sort By:</label>
            <select
                onChange={(e) => setSortOption(e.target.value)}
                value={sortOption || ""}
                style={{
                    padding: "10px",
                    fontSize: "16px",
                    borderRadius: "5px",
                    border: "1px solid #ccc",
                    width: "100%",
                    boxSizing: "border-box",
                    "@media (max-width: 768px)": {
                        fontSize: "14px",
                        padding: "8px",
                    },
                }}
            >
                <option disabled value="">
                    Select
                </option>
                <option value="p:LowToHigh">Price: Low to High</option>
                <option value="p:HighToLow">Price: High to Low</option>
                <option value="r:HighToLow">Rating: High to Low</option>
                <option value="r:LowToHigh">Rating: Low to High</option>
            </select>
            <div className="flex gap-5 mt-4">
                <button
                    onClick={filterHandler}
                    className="bg-green-500 text-white p-2 rounded-md mt-2 mx-auto"
                >
                    Apply Filter
                </button>
                <button
                    onClick={resetHandler}
                    className="bg-white text-green-500 border-green-500 border-2 p-2 rounded-md mt-2 mx-auto"
                >
                    Reset Filter
                </button>
            </div>
        </FilterSection>
    </FilterBox>
);

export default SearchFilters;
