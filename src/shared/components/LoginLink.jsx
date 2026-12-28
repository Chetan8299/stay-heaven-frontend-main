import { Link, useLocation } from "react-router-dom";

/** Goes to the login page, which comes back here afterwards. */
const LoginLink = ({ children, ...props }) => {
    const { pathname } = useLocation();
    return (
        <Link to="/login" state={{ from: pathname }} {...props}>
            {children}
        </Link>
    );
};

export default LoginLink;
