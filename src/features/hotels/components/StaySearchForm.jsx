import { allCities } from "@/features/hotels/data/cities";

const StaySearchForm = ({ value, onChange, onSearch }) => (
    <form
        className="sh-search"
        role="search"
        onSubmit={(e) => {
            e.preventDefault();
            onSearch(value.trim());
        }}
    >
        <label htmlFor="stay-search">
            Where to?
            <input
                id="stay-search"
                type="text"
                list="stay-cities"
                autoComplete="off"
                placeholder="City, state or hotel"
                value={value}
                onChange={(e) => onChange(e.target.value)}
            />
        </label>
        <datalist id="stay-cities">
            {allCities.map(({ name }) => (
                <option key={name} value={name} />
            ))}
        </datalist>
        <button className="sh-btn">Find stays</button>
    </form>
);

export default StaySearchForm;
