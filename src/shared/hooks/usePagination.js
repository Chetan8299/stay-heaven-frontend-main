import { useState } from "react";

export default function usePagination(items, itemsPerPage) {
    const [currentPage, setCurrentPage] = useState(1);
    const start = (currentPage - 1) * itemsPerPage;

    return {
        currentPage,
        setCurrentPage,
        totalPages: Math.ceil(items.length / itemsPerPage),
        currentItems: items.slice(start, start + itemsPerPage),
    };
}
