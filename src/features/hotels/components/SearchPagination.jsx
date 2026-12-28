import { ArrowLeft, ArrowRight } from "lucide-react";

const SearchPagination = ({ currentPage, totalPages, onChange }) => (
    <nav className="sh-pages" aria-label="Pages of stays">
        <button
            type="button"
            className="sh-chip"
            aria-label="Previous page"
            disabled={currentPage === 1}
            onClick={() => onChange(currentPage - 1)}
        >
            <ArrowLeft strokeWidth={3} />
        </button>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
                type="button"
                key={page}
                className="sh-chip"
                aria-label={`Page ${page}`}
                aria-current={page === currentPage ? "page" : undefined}
                onClick={() => onChange(page)}
            >
                {page}
            </button>
        ))}
        <button
            type="button"
            className="sh-chip"
            aria-label="Next page"
            disabled={currentPage === totalPages}
            onClick={() => onChange(currentPage + 1)}
        >
            <ArrowRight strokeWidth={3} />
        </button>
    </nav>
);

export default SearchPagination;
