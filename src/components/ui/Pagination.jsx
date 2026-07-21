import { MdChevronLeft, MdChevronRight } from "react-icons/md";

export default function Pagination({
    currentPage,
    startIndex,
    endIndex,
    totalRecords,
    totalPages,
    onPageChange
}) {
    return (
        <div className="flex items-center justify-end text-sm gap-1">

            Showing{" "}
            <strong>{startIndex + 1}</strong>
            -
            <strong>{endIndex}</strong>
            {" "}of{" "}
            <strong>{totalRecords}</strong>

            <div>
                <button
                    className="rounded-full hover:bg-primary"
                    disabled={currentPage === 1}
                    onClick={() => 
                        onPageChange(currentPage - 1)
                    }
                >
                    <MdChevronLeft className="text-2xl"/>
                </button>
                <button
                    className="rounded-full hover:bg-primary"
                    disabled={currentPage === totalPages}
                    onClick={() => 
                        onPageChange(currentPage + 1)
                    }
                >
                    <MdChevronRight className="text-2xl"/>
                </button>
            </div>
        </div>
    );
}