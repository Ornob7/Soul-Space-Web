import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface PaginationProps {
  currentPage: number;
  total: number;
  limit: number;
  className?: string;
  /** Base path for links, e.g. "/experts" or "/services/counselors" */
  basePath?: string;
  /**
   * Any extra search params to preserve in the URL
   * e.g. { type: "1", specialist: "anxiety" }
   */
  searchParams?: Record<string, string>;
}

const Pagination = ({
  currentPage,
  total,
  limit,
  className,
  basePath = "",
  searchParams = {},
}: PaginationProps) => {
  const totalPages = Math.ceil(total / limit);
  if (totalPages <= 1) return null;

  // Build href for a given page, preserving any existing search params
  const buildHref = (page: number) => {
    const params = new URLSearchParams({ ...searchParams, page: String(page) });
    return `${basePath}?${params.toString()}`;
  };

  // Build page number array with ellipsis
  const getPageNumbers = (): (number | "...")[] => {
    const pages: (number | "...")[] = [];

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
      return pages;
    }

    pages.push(1);
    if (currentPage > 3) pages.push("...");

    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);
    for (let i = start; i <= end; i++) pages.push(i);

    if (currentPage < totalPages - 2) pages.push("...");
    pages.push(totalPages);

    return pages;
  };

  const btnBase =
    "flex items-center justify-center w-9 h-9 rounded-full border border-[#E5EAEB] text-[#01292D] transition-all duration-200 hover:bg-[#2BB673] hover:text-white hover:border-[#2BB673]";

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-sm text-gray-500">
        Showing {(currentPage - 1) * limit + 1}–
        {Math.min(currentPage * limit, total)} of {total} specialists
      </p>
      <div
        className={cn(
          "flex items-center justify-center gap-1 sm:gap-2",
          className,
        )}
      >
        {/* Prev */}
        {currentPage === 1 ? (
          <span
            className={cn(btnBase, "pointer-events-none opacity-30")}
            aria-disabled="true"
            aria-label="Previous page"
          >
            <ChevronLeft size={16} />
          </span>
        ) : (
          <Link
            href={buildHref(currentPage - 1)}
            aria-label="Previous page"
            className={btnBase}
          >
            <ChevronLeft size={16} />
          </Link>
        )}

        {/* Page numbers */}
        {getPageNumbers().map((page, i) =>
          page === "..." ? (
            <span
              key={`ellipsis-${i}`}
              className="w-9 h-9 flex items-center justify-center text-gray-400 text-sm select-none"
            >
              ···
            </span>
          ) : (
            <Link
              key={page}
              href={buildHref(page)}
              aria-label={`Page ${page}`}
              aria-current={currentPage === page ? "page" : undefined}
              className={cn(
                "w-9 h-9 rounded-full text-sm font-medium border transition-all duration-200",
                currentPage === page
                  ? "bg-[#2BB673] text-white border-[#2BB673] shadow-md pointer-events-none"
                  : "border-[#E5EAEB] text-[#01292D] hover:bg-[#2BB673] hover:text-white hover:border-[#2BB673]",
              )}
            >
              <span className="flex items-center justify-center w-full h-full">
                {page}
              </span>
            </Link>
          ),
        )}

        {/* Next */}
        {currentPage === totalPages ? (
          <span
            className={cn(btnBase, "pointer-events-none opacity-30")}
            aria-disabled="true"
            aria-label="Next page"
          >
            <ChevronRight size={16} />
          </span>
        ) : (
          <Link
            href={buildHref(currentPage + 1)}
            aria-label="Next page"
            className={btnBase}
          >
            <ChevronRight size={16} />
          </Link>
        )}
      </div>
    </div>
  );
};

export default Pagination;
