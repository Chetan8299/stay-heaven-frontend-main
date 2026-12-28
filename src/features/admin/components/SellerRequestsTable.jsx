import SellerRequestRow from "@/features/admin/components/SellerRequestRow";

const SellerRequestsTable = ({ users, approveSeller, rejectSeller }) => (
    <div className="overflow-x-auto  max-md:ml-[-.6rem]">
        <div className="inline-block min-w-full py-2 align-middle">
            <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg max-md:rounded-lg">
                <table className="min-w-full divide-y divide-gray-300">
                    <thead className="bg-emerald-500">
                        <tr className="max-md:py-2">
                            <th
                                scope="col"
                                className="py-3.5 pl-4 pr-3 text-left text-xs font-semibold text-white uppercase tracking-wider sm:pl-6"
                            >
                                S.No.
                            </th>
                            <th className="py-3.5 pl-4 pr-3 text-left text-xs font-semibold text-white uppercase tracking-wider sm:pl-6">
                                Username
                            </th>
                            <th className="py-3.5 pl-4 pr-3 text-left text-xs font-semibold text-white uppercase tracking-wider sm:pl-6">
                                Email
                            </th>
                            <th className="py-3.5 pl-4 pr-3 text-left text-xs font-semibold text-white uppercase tracking-wider sm:pl-6">
                                Full Name
                            </th>
                            <th className="py-3.5 pl-4 pr-3 text-left text-xs font-semibold text-white uppercase tracking-wider sm:pl-6">
                                Phone Number
                            </th>
                            <th className="py-3.5 pl-4 pr-3 text-left text-xs font-semibold text-white uppercase tracking-wider sm:pl-6">
                                Address
                            </th>
                            <th className="py-3.5 pl-4 pr-3 text-left text-xs font-semibold text-white uppercase tracking-wider sm:pl-6">
                                Aadhaar Card
                            </th>
                            <th className="py-3.5 pl-4 pr-3 text-left text-xs font-semibold text-white uppercase tracking-wider sm:pl-6">
                                Pan Card
                            </th>
                            <th className="py-3.5 pl-4 pr-3 text-left text-xs font-semibold text-white uppercase tracking-wider sm:pl-6">
                                Seller
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 bg-white">
                        {users?.map((user, index) => (
                            <SellerRequestRow
                                key={index}
                                index={index}
                                user={user}
                                approveSeller={approveSeller}
                                rejectSeller={rejectSeller}
                            />
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
);

export default SellerRequestsTable;
