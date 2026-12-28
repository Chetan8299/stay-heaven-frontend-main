import { Link } from "react-router-dom";
import DataTable from "@/shared/components/DataTable";
import DocumentLink from "@/shared/components/DocumentLink";
import { formatAmount } from "@/shared/lib/format";

/**
 * Hotels with their owner and papers. columns come after the first ones, and
 * hold what an admin can do with each hotel on that page.
 */
const AdminHotelsTable = ({ label, hotels, columns, empty }) => (
    <DataTable
        label={label}
        rows={hotels}
        empty={empty}
        columns={[
            {
                header: "Hotel",
                cell: (hotel) => (
                    <>
                        <Link to={`/hotel/${hotel._id}`} className="sh-table-link">
                            {hotel.title}
                        </Link>
                        <small>
                            {hotel.city}, {hotel.state}
                        </small>
                    </>
                ),
            },
            { header: "Owner", cell: (hotel) => hotel.owner?.username },
            { header: "Per night", cell: (hotel) => `₹${formatAmount(hotel.price)}` },
            {
                header: "Papers",
                cell: (hotel) => <DocumentLink url={hotel.pdf}>document</DocumentLink>,
            },
            ...columns,
        ]}
    />
);

export default AdminHotelsTable;
