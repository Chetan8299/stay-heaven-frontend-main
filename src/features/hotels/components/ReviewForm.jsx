import Rating from "@mui/material/Rating";

const ReviewForm = ({ showPopup, changeComment, comment, commentHandler }) => (
    <div className="mb-10">
        <h2 className="text-2xl font-bold text-slate-800 mb-8">Write a Review</h2>

        <div className="bg-white p-6 rounded-xl shadow-sm space-y-6">
            <div className="flex flex-col md:flex-row gap-8">
                <div className="flex-shrink-0">
                    <p className="text-sm text-slate-600 mb-2 z-[-10]">Your Rating</p>
                    <div
                        style={{
                            position: "relative",
                            zIndex: showPopup ? "-1" : "0",
                        }}
                    >
                        <Rating
                            name="half-rating"
                            defaultValue={0}
                            precision={0.5}
                            onChange={(e) =>
                                changeComment({ rating: Number(e.target.value) })
                            }
                            value={comment.rating}
                            size="large"
                            className="text-green-600 relative z-0"
                        />
                    </div>
                </div>

                <div className="flex-grow w-full space-y-4">
                    <textarea
                        className="w-full px-4 py-3 h-32 text-slate-700 bg-slate-50 border border-slate-200 
    rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none 
    transition-all duration-200 placeholder-slate-400"
                        onChange={(e) => changeComment({ message: e.target.value })}
                        value={comment.message}
                        placeholder="Share your experience with this product..."
                    />

                    <button
                        onClick={commentHandler}
                        className="px-6 py-2.5 bg-green-600 text-white font-medium text-sm
    rounded-lg hover:bg-green-700 transition-all duration-200 
    hover:shadow-md active:scale-95 z-0"
                    >
                        Submit Review
                    </button>
                </div>
            </div>
        </div>
    </div>
);

export default ReviewForm;
