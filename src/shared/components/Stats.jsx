/** A dashboard's headline numbers, as [label, value] pairs. */
const Stats = ({ items }) => (
    <dl className="sh-stats">
        {items.map(([label, value]) => (
            <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
            </div>
        ))}
    </dl>
);

export default Stats;
