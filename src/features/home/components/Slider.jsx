const Slider = ({ id, label, value, display = value, onChange, ...range }) => (
    <label className="sh-slider" htmlFor={id}>
        <span>
            {label}
            <output htmlFor={id}>{display}</output>
        </span>
        <input
            id={id}
            type="range"
            value={value}
            onChange={(e) => onChange(Number(e.target.value))}
            {...range}
        />
    </label>
);

export default Slider;
