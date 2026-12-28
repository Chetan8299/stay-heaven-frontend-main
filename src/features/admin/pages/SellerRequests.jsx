import { userColumns } from "@/features/admin/components/userColumns";
import useSellerRequests from "@/features/admin/hooks/useSellerRequests";
import DashboardPage from "@/shared/components/DashboardPage";
import DataTable from "@/shared/components/DataTable";
import DecisionButtons from "@/shared/components/DecisionButtons";

const SellerRequests = () => {
    const { isLoading, users, approveSeller, rejectSeller } = useSellerRequests();

    return (
        <DashboardPage title="New sellers" isLoading={isLoading}>
            <DataTable
                label="New sellers"
                rows={users}
                empty="No one is waiting to become a seller."
                columns={[
                    ...userColumns,
                    {
                        header: "Answer",
                        cell: ({ _id }) => (
                            <DecisionButtons
                                onYes={() => approveSeller(_id)}
                                onNo={() => rejectSeller(_id)}
                            />
                        ),
                    },
                ]}
            />
        </DashboardPage>
    );
};

export default SellerRequests;
