import ReactSlider from "react-slider";
import FacilitySwitches from "@/features/hotels/components/FacilitySwitches";
import { MAX_PRICE } from "@/features/hotels/state/searchSlice";
import { formatAmount } from "@/shared/lib/format";

const SearchFilters = ({ isWanted, toggleFacility, priceRange, setPriceRange }) => (
    <>
        <h2>What do you need?</h2>
        <FacilitySwitches isOn={isWanted} onToggle={toggleFacility} />
        <h2>Price a night</h2>
        <ReactSlider
            className="sh-range"
            thumbClassName="sh-range-thumb"
            trackClassName="sh-range-track"
            ariaLabel={["Lowest price", "Highest price"]}
            value={priceRange}
            min={0}
            max={MAX_PRICE}
            step={500}
            minDistance={500}
            onChange={setPriceRange}
        />
        <p className="sh-range-ends">
            <span>₹{formatAmount(priceRange[0])}</span>
            <span>
                ₹{formatAmount(priceRange[1])}
                {priceRange[1] === MAX_PRICE && " or more"}
            </span>
        </p>
    </>
);

export default SearchFilters;
