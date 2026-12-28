import { Link } from "react-router-dom";

/** Goes to a home page section: by scrolling on the home page, else by link. */
const SectionLink = ({ id, scrollTo, onClick, children }) => {
    if (!scrollTo) {
        return (
            <Link to={`/#${id}`} onClick={onClick}>
                {children}
            </Link>
        );
    }
    return (
        <button
            type="button"
            onClick={() => {
                onClick?.();
                scrollTo(id);
            }}
        >
            {children}
        </button>
    );
};

export default SectionLink;
