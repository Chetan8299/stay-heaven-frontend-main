import AdminHotelsTable from "@/features/admin/components/AdminHotelsTable";
import useHotelRequests from "@/features/admin/hooks/useHotelRequests";
import DashboardPage from "@/shared/components/DashboardPage";
import DecisionButtons from "@/shared/components/DecisionButtons";

const HotelRequests = () => {
    const { isLoading, hotels, approveHotel } = useHotelRequests();

    return (
        <DashboardPage title="New hotels" isLoading={isLoading}>
            <AdminHotelsTable
                label="New hotels"
                hotels={hotels}
                empty="No new hotels to check."
                columns={[
                    {
                        header: "Answer",
                        cell: ({ _id }) => (
                            <DecisionButtons
                                onYes={() => approveHotel(_id, "approved")}
                                onNo={() => approveHotel(_id, "rejected")}
                            />
                        ),
                    },
                ]}
            />
        </DashboardPage>
    );
};

export default HotelRequests;
