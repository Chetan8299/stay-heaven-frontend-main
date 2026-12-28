import { FACILITIES } from "@/features/hotels/data/facilities";

/** Facility checkboxes in the look of the page that uses them (styles). */
const FacilityCheckboxes = ({ styles, isChecked, onChange, iconSize = 24 }) => {
    const { CheckboxContainer, CheckboxLabel, HiddenCheckbox } = styles;

    return (
        <CheckboxContainer>
            {FACILITIES.map(({ name, label, Icon, size = iconSize }) => (
                <CheckboxLabel key={name} checked={isChecked(name)}>
                    <HiddenCheckbox
                        name={name}
                        checked={isChecked(name)}
                        onChange={onChange}
                    />
                    <Icon size={size} />
                    {label}
                </CheckboxLabel>
            ))}
        </CheckboxContainer>
    );
};

export default FacilityCheckboxes;
