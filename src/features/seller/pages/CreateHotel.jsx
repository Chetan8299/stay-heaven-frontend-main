import useCreateHotel from "@/features/seller/hooks/useCreateHotel";
import CreateHotelForm from "@/features/seller/components/CreateHotelForm";
import {
    Container,
    CreateButton,
    Title,
} from "@/features/seller/components/HotelForm.styles";

const CreateHotel = () => {
    const { openForm, isFormOpen, createHotel, closeForm } = useCreateHotel();

    return (
        <Container
            style={{
                marginTop: "1em",
            }}
        >
            <div className="flex items-center justify-center h-[85vh]">
                <div className="w-80 h-80 bg-white shadow-lg rounded-lg flex flex-col items-center justify-center p-5 transform transition-all duration-300 ease-in-out hover:scale-105">
                    <Title className="text-center mb-4">My Created Places</Title>
                    <CreateButton
                        onClick={openForm}
                        className="mt-4 bg-green-500 text-white rounded-md py-2 px-4 transition-all duration-300 ease-in-out hover:bg-green-600"
                    >
                        Create a Place
                    </CreateButton>
                </div>
            </div>

            {isFormOpen && <CreateHotelForm onSave={createHotel} onClose={closeForm} />}
        </Container>
    );
};

export default CreateHotel;
