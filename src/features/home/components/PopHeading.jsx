/** A heading whose letters bounce in. useHomeMotion animates .sh-letter. */
const PopHeading = ({ as: Tag = "h2", children, ...props }) => (
    <Tag aria-label={children} data-pop {...props}>
        {children.split(" ").map((word, index) => (
            <span key={index} aria-hidden="true">
                <span className="sh-word">
                    {[...word].map((letter, i) => (
                        <span key={i} className="sh-letter">
                            {letter}
                        </span>
                    ))}
                </span>{" "}
            </span>
        ))}
    </Tag>
);

export default PopHeading;
