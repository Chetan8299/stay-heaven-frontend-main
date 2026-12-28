import OrderRequestRow from "@/features/seller/components/OrderRequestRow";

const OrderRequestsTable = ({ orders, approveOrder }) => (
    <div className="overflow-x-auto max-md:ml-[-0.7rem]">
        <div className="inline-block min-w-full py-2 align-middle">
            <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 max-md:rounded-lg md:rounded-lg ">
                <table className="min-w-full divide-y divide-emerald-200">
                    <thead className="bg-emerald-500">
                        <tr>
                            {[
                                "S.No.",
                                "Order Id",
                                "Hotel Name",
                                "Check-in",
                                "Check-out",
                                "Rooms",
                                "Amount",
                                "Approve/Reject",
                            ].map((header) => (
                                <th
                                    key={header}
                                    scope="col"
                                    className="px-4 py-5 text-left text-xs font-medium text-white uppercase tracking-wider  "
                                >
                                    {header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-emerald-100">
                        {orders?.map((order, index) => (
                            <OrderRequestRow
                                key={order._id}
                                index={index}
                                order={order}
                                approveOrder={approveOrder}
                            />
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
);

export default OrderRequestsTable;
