import { FACILITIES } from "@/features/hotels/data/facilities";

const FacilitySwitches = ({ isOn, onToggle }) => (
    <div className="sh-switches">
        {FACILITIES.map(({ name, label }) => (
            <label key={name} htmlFor={`switch-${name}`}>
                {label}
                <input
                    id={`switch-${name}`}
                    type="checkbox"
                    role="switch"
                    checked={isOn(name)}
                    onChange={() => onToggle(name)}
                />
            </label>
        ))}
    </div>
);

export default FacilitySwitches;
