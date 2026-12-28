import HotelForm from "@/features/seller/components/HotelForm";
import useCreateHotel from "@/features/seller/hooks/useCreateHotel";
import DashboardPage from "@/shared/components/DashboardPage";

const CreateHotel = () => {
    const form = useCreateHotel();

    return (
        <DashboardPage title="Add a hotel">
            <p className="sh-lead">
                An admin checks each new hotel before guests can book it.
            </p>
            <div className="sh-card">
                <HotelForm
                    form={form}
                    pdfLabel="Attach hotel documents"
                    submitLabel="Add hotel"
                />
            </div>
        </DashboardPage>
    );
};

export default CreateHotel;
