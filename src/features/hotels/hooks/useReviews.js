import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { addReview, removeReview } from "@/features/hotels/state/hotelsSlice";
import { createReview, deleteReview } from "@/features/hotels/services/reviewService";
import useAction from "@/shared/hooks/useAction";

const EMPTY_COMMENT = { message: "", rating: 0 };

export default function useReviews() {
    const { id: hotelId } = useParams();
    const user = useSelector((state) => state.user.userData);
    const reviews = useSelector((state) => state.hotels.reviews);
    const [comment, setComment] = useState(EMPTY_COMMENT);
    const dispatch = useDispatch();
    const run = useAction();

    const total = reviews.reduce((sum, review) => sum + review.rating, 0);

    return {
        user,
        reviews,
        hotelRating: reviews.length ? total / reviews.length : 0,
        comment,
        changeComment: (changes) => setComment((prev) => ({ ...prev, ...changes })),
        commentHandler: () =>
            run(async () => {
                dispatch(addReview(await createReview(hotelId, comment)));
                setComment(EMPTY_COMMENT);
            }),
        handleDeleteReview: (id) =>
            run(async () => {
                await deleteReview(id, hotelId);
                dispatch(removeReview(id));
            }),
    };
}
