import { Link } from "react-router-dom";

const DocumentLink = ({ url }) =>
    url ? (
        <Link target="_blank" to={url}>
            <button className="px-3 py-1 text-emerald-600 hover:text-emerald-900 font-medium transition duration-300">
                Document
            </button>
        </Link>
    ) : (
        "N/A"
    );

export default DocumentLink;
