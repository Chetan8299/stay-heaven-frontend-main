import { ChevronLeft, ChevronRight } from "lucide-react";

const HomePagination = ({ currentPage, totalPages, handlePageChange }) => (
    <div className="landing__pagination">
        <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="landing__pagination-button"
            aria-label="Previous page"
        >
            <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="landing__pagination-numbers">
            {Array.from({ length: totalPages }, (_, i) => i + 1)?.map((pageNum) => (
                <button
                    key={pageNum}
                    onClick={() => handlePageChange(pageNum)}
                    className={`landing__pagination-number ${
                        pageNum === currentPage
                            ? "landing__pagination-number--active"
                            : ""
                    }`}
                >
                    {pageNum}
                </button>
            ))}
        </div>

        <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="landing__pagination-button"
            aria-label="Next page"
        >
            <ChevronRight className="w-5 h-5" />
        </button>
    </div>
);

export default HomePagination;
