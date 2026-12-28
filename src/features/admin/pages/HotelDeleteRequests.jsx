import AdminHotelsTable from "@/features/admin/components/AdminHotelsTable";
import useHotelDeleteRequests from "@/features/admin/hooks/useHotelDeleteRequests";
import DashboardPage from "@/shared/components/DashboardPage";
import DecisionButtons from "@/shared/components/DecisionButtons";

const HotelDeleteRequests = () => {
    const { isLoading, hotels, approveDelete, rejectDelete } = useHotelDeleteRequests();

    return (
        <DashboardPage title="Delete requests" isLoading={isLoading}>
            <AdminHotelsTable
                label="Delete requests"
                hotels={hotels}
                empty="Nobody wants to delete a hotel."
                columns={[
                    { header: "Reason", cell: (hotel) => hotel.deleteReason },
                    {
                        header: "Answer",
                        cell: ({ _id }) => (
                            <DecisionButtons
                                yes="Delete hotel"
                                no="Keep hotel"
                                onYes={() => approveDelete(_id)}
                                onNo={() => rejectDelete(_id)}
                            />
                        ),
                    },
                ]}
            />
        </DashboardPage>
    );
};

export default HotelDeleteRequests;
