import { useState } from 'react'

export default function usePagination(data, recordsPerPage=15) {
    const [currentPage, setCurrentPage] = useState(1);
    const totalPages = Math.ceil(data.length / recordsPerPage);
    const startIndex = (currentPage-1) * recordsPerPage;
    const endIndex = startIndex + recordsPerPage;
    const currentRecords = data.slice(startIndex, endIndex);

    return {
        currentPage,
        setCurrentPage,
        totalPages,
        startIndex,
        endIndex,
        currentRecords,
        totalRecords: data.length,
        recordsPerPage
    };
}