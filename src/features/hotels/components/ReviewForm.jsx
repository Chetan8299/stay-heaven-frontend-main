import Rating from "@mui/material/Rating";

const ReviewForm = ({ comment, changeComment, commentHandler }) => (
    <form
        className="sh-review-form"
        onSubmit={(e) => {
            e.preventDefault();
            commentHandler();
        }}
    >
        <h3>Stayed here?</h3>
        <fieldset>
            <legend>Your rating</legend>
            <Rating
                name="review-rating"
                precision={0.5}
                size="large"
                value={comment.rating}
                onChange={(_, rating) => changeComment({ rating: rating ?? 0 })}
            />
        </fieldset>
        <label className="sh-field" htmlFor="review-message">
            Your review
            <textarea
                id="review-message"
                rows="4"
                placeholder="What should the next guest know?"
                value={comment.message}
                onChange={(e) => changeComment({ message: e.target.value })}
            />
        </label>
        <button className="sh-btn">Post review</button>
    </form>
);

export default ReviewForm;
