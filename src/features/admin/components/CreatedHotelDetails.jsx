const CreatedHotelDetails = ({ hotel, onClose, onOpenHotel }) => (
    <div className="w-[90vw] sm:w-[70vw] lg:w-[40vw] h-[80vh] flex flex-col items-center justify-center bg-white rounded-md relative p-4">
        <div
            className="absolute right-[2%] top-[2%] text-xl font-bold cursor-pointer"
            onClick={onClose}
        >
            X
        </div>
        <img
            className="w-[90%] h-3/5 object-cover rounded-md"
            src={hotel.images[0]}
            alt="Booking"
        />
        <h1 className="text-center text-2xl font-bold text-green-500">{hotel.title}</h1>
        <p className="text-center text-black font-semibold">{hotel.description}</p>
        <p className="font-semibold">Hotel id: {hotel._id}</p>
        <button
            onClick={() => onOpenHotel(hotel._id)}
            className="btn bg-green-500 text-white hover:bg-green-700"
        >
            More Details
        </button>
    </div>
);

export default CreatedHotelDetails;
