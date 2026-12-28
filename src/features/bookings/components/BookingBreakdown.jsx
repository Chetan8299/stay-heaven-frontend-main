/** How many bookings are waiting, confirmed and cancelled, as bars. */
const BookingBreakdown = ({ waiting, confirmed, cancelled }) => {
    const bars = [
        ["Waiting", waiting],
        ["Confirmed", confirmed],
        ["Cancelled", cancelled],
    ];
    const most = Math.max(waiting, confirmed, cancelled);

    return (
        <section className="sh-card">
            <h2>Bookings by status</h2>
            {most === 0 ? (
                <p>No bookings in this period.</p>
            ) : (
                <ul className="sh-bars-list">
                    {bars.map(([label, count]) => (
                        <li key={label}>
                            <span>{label}</span>
                            <span className="sh-count-bar">
                                <i style={{ width: `${(count / most) * 100}%` }} />
                            </span>
                            <b>{count}</b>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
};

export default BookingBreakdown;
