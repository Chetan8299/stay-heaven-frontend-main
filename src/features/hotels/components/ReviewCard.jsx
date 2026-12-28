import Rating from "@mui/material/Rating";
import { MdDelete } from "react-icons/md";
import { Avatar } from "@/features/hotels/components/HotelDetails.styles";

const ReviewCard = ({ review, user, showPopup, handleDeleteReview }) => (
    <div
        className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-md 
    transition-all duration-200"
    >
        <div className="flex items-start gap-4 mb-4">
            <Avatar
                src={review.user.avatar}
                className="w-20 h-10 rounded-full ring-2 ring-slate-100"
            />
            <div className="flex-1">
                <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-slate-900">
                        {review.user.username}
                    </h4>
                    {user && user._id === review.user._id && (
                        <button
                            onClick={() => handleDeleteReview(review._id)}
                            className="p-1.5 text-slate-400 hover:text-red-500 
                        opacity-0 group-hover:opacity-100 transition-all duration-200 z-0"
                        >
                            <MdDelete size={18} />
                        </button>
                    )}
                </div>
                <Rating
                    name="half-rating-read"
                    defaultValue={0}
                    precision={0.5}
                    value={review.rating}
                    readOnly
                    size="small"
                    className={`text-green-600 relative ${showPopup && "z-[-1]"}`}
                />
            </div>
        </div>

        <p className="text-slate-600 text-sm leading-relaxed">{review.message}</p>
    </div>
);

export default ReviewCard;
