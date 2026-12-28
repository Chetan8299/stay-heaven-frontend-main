import { Link } from "react-router-dom";
import ReviewCard from "@/features/hotels/components/ReviewCard";
import ReviewForm from "@/features/hotels/components/ReviewForm";
import PopHeading from "@/shared/components/PopHeading";

const Reviews = ({
    user,
    isLoggedIn,
    reviews,
    comment,
    changeComment,
    commentHandler,
    handleDeleteReview,
}) => (
    <section className="sh-band sh-scallop sh-reviews">
        <div className="sh-in">
            <div className="sh-head">
                <PopHeading>Word from the guests</PopHeading>
            </div>
            <div className="sh-reviews-layout">
                {isLoggedIn ? (
                    <ReviewForm
                        comment={comment}
                        changeComment={changeComment}
                        commentHandler={commentHandler}
                    />
                ) : (
                    <div className="sh-review-form">
                        <h3>Stayed here?</h3>
                        <p>Log in to tell the next guest about it.</p>
                        <Link to="/login" className="sh-btn">
                            Log in
                        </Link>
                    </div>
                )}
                <div className="sh-review-list">
                    {reviews.map((review) => (
                        <ReviewCard
                            key={review._id}
                            review={review}
                            isMine={isLoggedIn && user._id === review.user._id}
                            onDelete={handleDeleteReview}
                        />
                    ))}
                    {reviews.length === 0 && <p className="sh-lead">No reviews yet.</p>}
                </div>
            </div>
        </div>
    </section>
);

export default Reviews;
