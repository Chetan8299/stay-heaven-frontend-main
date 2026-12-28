const DeleteHotelDialog = ({ onClose, onSubmit }) => (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 transition-opacity duration-300 ease-in-out">
        <div className="bg-white rounded-lg shadow-xl p-6 m-4 max-w-xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-semibold text-emerald-700">
                    Delete Hotel
                </h2>
                <button className="text-gray-500 hover:text-gray-700" onClick={onClose}>
                    ✕
                </button>
            </div>
            <form onSubmit={onSubmit} className="space-y-6">
                <div className="space-y-4">
                    <div className="space-y-2">
                        <textarea
                            required
                            rows={5}
                            className="border-2 outline-none resize-none border-green-500 rounded-md w-full p-2 placeholder:text-green-500/50"
                            placeholder="Write the reason here..."
                            name="reason"
                            id="reason"
                        ></textarea>
                    </div>
                </div>
                <button
                    type="submit"
                    className="btn bg-green-500 outline-none text-white hover:bg-white hover:border-green-500 hover:border-2 hover:text-black transition-all duration-500"
                >
                    Submit
                </button>
            </form>
        </div>
    </div>
);

export default DeleteHotelDialog;
