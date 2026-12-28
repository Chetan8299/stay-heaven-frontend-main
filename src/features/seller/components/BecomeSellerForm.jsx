const BecomeSellerForm = ({ error, attachAadhar, attachPan, onSubmit }) => (
    <form onSubmit={onSubmit} className="space-y-6">
        {error && <p className="text-red-500">{error}</p>}
        <div className="relative">
            <input
                name="address"
                placeholder="Residential Address"
                type="text"
                required
                className="w-full p-3 border-2 rounded-lg focus:outline-none focus:border-green-500"
            />
        </div>

        <div className="mb-4">
            <label className="block text-gray-700 mb-1">Upload Aadhar Card (PDF)</label>
            <input
                required
                type="file"
                accept=".pdf"
                onChange={attachAadhar}
                className="block w-full text-sm text-gray-500 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
            />
        </div>

        <div className="mb-4">
            <label className="block text-gray-700 mb-1">Upload Pan Card (PDF)</label>
            <input
                required
                type="file"
                accept=".pdf"
                onChange={attachPan}
                className="block w-full text-sm text-gray-500 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
            />
        </div>

        <button
            type="submit"
            className="w-full py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition"
        >
            Verify
        </button>

        <p className="text-xs text-red-400">
            Note: If you are seeing this form, it means you need to apply to become a
            seller. If you have previously applied and your application was rejected,
            please apply again.
        </p>
    </form>
);

export default BecomeSellerForm;
