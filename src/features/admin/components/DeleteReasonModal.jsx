const DeleteReasonModal = ({ reason, onClose }) => (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
        <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-4 h-fit max-h-[90vh] overflow-y-auto">
            <div className="relative">
                <button
                    className="absolute top-2 right-2 bg-white rounded-full p-2 text-gray-600 hover:text-gray-800"
                    onClick={onClose}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                        />
                    </svg>
                </button>
            </div>
            <div className="p-6 space-y-4">
                <h2 className="text-2xl font-bold text-green-800">Reason</h2>
                <h4>{reason}</h4>
            </div>
        </div>
    </div>
);

export default DeleteReasonModal;
