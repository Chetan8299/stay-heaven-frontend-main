import { ChevronLeft, ChevronRight } from "lucide-react";
import {
    NavigationButton,
    PageButton,
    PaginationContainer,
    PaginationNumbers,
} from "@/features/hotels/components/Search.styles";

const SearchPagination = ({ currentPage, totalPages, handlePageChange }) => (
    <PaginationContainer>
        <NavigationButton
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
        >
            <ChevronLeft size={20} />
        </NavigationButton>

        <PaginationNumbers>
            {Array.from({ length: totalPages }, (_, i) => i + 1)?.map((pageNum) => (
                <PageButton
                    key={pageNum}
                    onClick={() => handlePageChange(pageNum)}
                    active={pageNum === currentPage}
                >
                    {pageNum}
                </PageButton>
            ))}
        </PaginationNumbers>

        <NavigationButton
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
        >
            <ChevronRight size={20} />
        </NavigationButton>
    </PaginationContainer>
);

export default SearchPagination;
