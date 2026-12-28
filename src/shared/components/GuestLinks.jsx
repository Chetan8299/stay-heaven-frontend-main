import { Link } from "react-router-dom";

const GuestLinks = ({ toggleMenu }) => (
    <div className="flex">
        <li>
            <Link to="/signup" onClick={toggleMenu}>
                <button className="sigg button-animation relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-l font-medium text-gray-900 rounded-lg group dark:text-gray-900">
                    <span className="span-mother relative px-5 py-2.5 max-[500px]:px-2 max-[500px]:py-1.5 transition-all ease-in duration-75 rounded-md group-hover:bg-opacity-0">
                        <span>S</span>
                        <span>i</span>
                        <span>g</span>
                        <span>n</span>
                        <span> </span>
                        <span>U</span>
                        <span>p</span>
                    </span>
                    <span className="span-mother2">
                        <span>S</span>
                        <span>i</span>
                        <span>g</span>
                        <span>n</span>
                        <span> </span>
                        <span>U</span>
                        <span>p</span>
                    </span>
                </button>
            </Link>
        </li>
        <li>
            <Link to="/login" onClick={toggleMenu}>
                <button className="logg button-animation relative inline-flex max-[500px]:mt-2 items-center justify-center mr-2 mb-2 me-2 overflow-hidden text-l font-medium text-gray-900 rounded-lg group dark:text-gray-900">
                    <span className="span-mother relative px-5 py-2.5 max-[500px]:px-2 max-[500px]:py-1.5 transition-all ease-in duration-75 rounded-md group-hover:bg-opacity-0">
                        <span>L</span>
                        <span>o</span>
                        <span>g</span>
                        <span>i</span>
                        <span>n</span>
                    </span>
                    <span className="span-mother2">
                        <span>L</span>
                        <span>o</span>
                        <span>g</span>
                        <span>i</span>
                        <span>n</span>
                    </span>
                </button>
            </Link>
        </li>
    </div>
);

export default GuestLinks;
