import Rating from "@mui/material/Rating";
import { Trash2 } from "lucide-react";

const ReviewCard = ({ review, isMine, onDelete }) => (
    <article className="sh-review">
        <header>
            <img src={review.user.avatar} alt="" />
            <div>
                <h3>{review.user.username}</h3>
                <Rating value={review.rating} precision={0.5} readOnly size="small" />
            </div>
            {isMine && (
                <button
                    type="button"
                    aria-label="Delete your review"
                    onClick={() => onDelete(review._id)}
                >
                    <Trash2 size={20} />
                </button>
            )}
        </header>
        <p>{review.message}</p>
    </article>
);

export default ReviewCard;
