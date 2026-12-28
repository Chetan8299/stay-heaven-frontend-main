import DataTable from "@/shared/components/DataTable";
import DocumentLink from "@/shared/components/DocumentLink";
import StatusTag from "@/shared/components/StatusTag";
import { formatAmount } from "@/shared/lib/format";

const SellerHotelsTable = ({ hotels, onEdit, onUndoDelete, onDelete, empty }) => {
    const columns = [
        {
            header: "Hotel",
            cell: (hotel) => (
                <>
                    <strong>{hotel.title}</strong>
                    <small>
                        {hotel.city}, {hotel.state}
                    </small>
                </>
            ),
        },
        { header: "Per night", cell: (hotel) => `₹${formatAmount(hotel.price)}` },
        { header: "You earned", cell: (hotel) => `₹${formatAmount(hotel.revenue)}` },
        {
            header: "Status",
            cell: (hotel) => <StatusTag status={hotel.approvalStatus} />,
        },
        {
            header: "Papers",
            cell: (hotel) => <DocumentLink url={hotel.pdf}>document</DocumentLink>,
        },
        {
            header: "Change",
            cell: (hotel) => (
                <div className="sh-row-actions">
                    <button
                        type="button"
                        className="sh-btn"
                        onClick={() => onEdit(hotel)}
                    >
                        Edit
                    </button>
                    {hotel.deleted ? (
                        <button
                            type="button"
                            className="sh-btn sh-btn-pink"
                            onClick={() => onUndoDelete(hotel._id)}
                        >
                            Keep hotel
                        </button>
                    ) : (
                        <button
                            type="button"
                            className="sh-btn sh-btn-pink"
                            onClick={() => onDelete(hotel._id)}
                        >
                            Delete
                        </button>
                    )}
                </div>
            ),
        },
    ];

    return (
        <DataTable label="Your hotels" columns={columns} rows={hotels} empty={empty} />
    );
};

export default SellerHotelsTable;
