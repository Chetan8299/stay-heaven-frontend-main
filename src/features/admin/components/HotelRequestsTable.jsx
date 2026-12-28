import HotelRequestRow from "@/features/admin/components/HotelRequestRow";

const HotelRequestsTable = ({ hotels, approveHotel }) => (
    <div className="overflow-x-auto max-md:ml-[-0.7rem]">
        <div className="inline-block min-w-full py-2 align-middle">
            <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg max-md:rounded-lg">
                <table className="min-w-full divide-y divide-emerald-200 rounded">
                    <thead className="bg-emerald-500 rounded">
                        <tr>
                            {[
                                "S.No.",
                                "Hotel Name",
                                "Owner",
                                "Price",
                                "City",
                                "Status",
                                "Document",
                                "Details",
                            ].map((header) => (
                                <th
                                    key={header}
                                    scope="col"
                                    className="px-4 py-5 text-left text-xs font-medium text-white uppercase tracking-wider max-md:py-4"
                                >
                                    {header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-emerald-100">
                        {hotels?.map((hotel, index) => (
                            <HotelRequestRow
                                key={hotel._id}
                                index={index}
                                hotel={hotel}
                                approveHotel={approveHotel}
                            />
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
);

export default HotelRequestsTable;
