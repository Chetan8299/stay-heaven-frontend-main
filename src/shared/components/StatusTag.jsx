const LABELS = {
    "in-progress": "Waiting",
    pending: "Waiting",
    confirmed: "Confirmed",
    approved: "Approved",
    cancelled: "Cancelled",
    rejected: "Rejected",
};

/** The approval status of a booking or a hotel. */
const StatusTag = ({ status, label = LABELS[status] }) => (
    <span className={`sh-status is-${status}`}>{label}</span>
);

export default StatusTag;
