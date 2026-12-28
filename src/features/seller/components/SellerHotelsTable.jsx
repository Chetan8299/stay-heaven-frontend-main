import SellerHotelRow from "@/features/seller/components/SellerHotelRow";

const SellerHotelsTable = ({ hotels, onEdit, onUndoDelete, onDelete }) => (
    <div className="ml-4 overflow-x-auto shadow-md rounded-lg max-md:ml-[-.4rem]  mr-2">
        <table className="w-[77vw] divide-y divide-brown-300 border border-brown-200 rounded-lg overflow-hidden">
            <thead className="bg-emerald-500 text-white">
                <tr>
                    <th
                        scope="col"
                        className="py-4 pl-4 pr-3 text-left text-sm font-semibold text-white"
                    >
                        S.No.
                    </th>
                    <th className="py-4 px-4 text-center text-sm font-semibold text-white">
                        Hotel Name
                    </th>
                    <th className="py-4 px-4 text-center text-sm font-semibold ">
                        Price
                    </th>
                    <th className="py-4 px-4 text-center text-sm font-semibold ">
                        City
                    </th>
                    <th className="py-4 px-4 text-center text-sm font-semibold ">
                        State
                    </th>
                    <th className="py-4 px-4 text-center text-sm font-semibold ">
                        Revenue
                    </th>
                    <th className="py-4 px-4 text-center text-sm font-semibold ">
                        Details
                    </th>
                    <th className="py-4 px-4 text-center text-sm font-semibold ">
                        Document
                    </th>
                    <th className="py-4 px-4 text-center text-sm font-semibold ">
                        Status
                    </th>
                    <th className="py-4 px-4 text-center text-sm font-semibold ">
                        Delete
                    </th>
                </tr>
            </thead>
            <tbody className="divide-y divide-emerald-200 bg-emerald-50">
                {hotels.map((hotel, index) => (
                    <SellerHotelRow
                        key={hotel._id}
                        index={index}
                        hotel={hotel}
                        onEdit={onEdit}
                        onUndoDelete={onUndoDelete}
                        onDelete={onDelete}
                    />
                ))}
            </tbody>
        </table>
    </div>
);

export default SellerHotelsTable;
