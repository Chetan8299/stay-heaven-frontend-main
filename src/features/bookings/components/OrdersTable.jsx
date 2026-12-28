import { hostShare, platformFee } from "@/features/bookings/lib/fees";
import DataTable from "@/shared/components/DataTable";
import DecisionButtons from "@/shared/components/DecisionButtons";
import StatusTag from "@/shared/components/StatusTag";
import { formatAmount, formatDay } from "@/shared/lib/format";

const money = (amount) => `₹${formatAmount(amount)}`;

const FIRST_COLUMNS = [
    {
        header: "Hotel",
        cell: (order) => (
            <>
                <strong>{order.hotel.title}</strong>
                <small>{order._id}</small>
            </>
        ),
    },
    {
        header: "Dates",
        cell: (order) => `${formatDay(order.checkin)} to ${formatDay(order.checkout)}`,
    },
    { header: "Rooms", cell: (order) => order.rooms },
];

const HOST_MONEY = [
    { header: "You earn", cell: (order) => money(hostShare(order.amount)) },
];

const ADMIN_MONEY = [
    { header: "Paid", cell: (order) => money(order.amount) },
    { header: "Our fee", cell: (order) => money(platformFee(order.amount)) },
];

/**
 * Bookings, for the host or for admins. With onDecide the host can answer each
 * one, otherwise the table shows its status.
 */
const OrdersTable = ({ orders, forAdmin, onSelect, onDecide, empty }) => {
    const columns = [
        ...FIRST_COLUMNS,
        ...(forAdmin ? ADMIN_MONEY : HOST_MONEY),
        onDecide
            ? {
                  header: "Answer",
                  cell: ({ _id }) => (
                      <DecisionButtons
                          yes="Confirm"
                          onYes={() => onDecide(_id, "confirmed")}
                          onNo={() => onDecide(_id, "cancelled")}
                      />
                  ),
              }
            : {
                  header: "Status",
                  cell: ({ approvalStatus }) => <StatusTag status={approvalStatus} />,
              },
        {
            header: "Details",
            cell: (order) => (
                <button
                    type="button"
                    className="sh-text-btn"
                    onClick={() => onSelect(order)}
                >
                    See more
                </button>
            ),
        },
    ];

    return <DataTable label="Bookings" columns={columns} rows={orders} empty={empty} />;
};

export default OrdersTable;
