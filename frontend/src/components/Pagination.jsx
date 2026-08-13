import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Minimal Google-Style Pagination Component for ReliefOps
 * Renders centered page numbers with active underline and subtle next/prev controls.
 */
export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const handlePageClick = (page) => {
    if (page >= 1 && page <= totalPages && page !== currentPage) {
      onPageChange(page);
    }
  };

  // Generate page numbers window (up to 7 items max)
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      let start = Math.max(1, currentPage - 2);
      let end = Math.min(totalPages, currentPage + 2);

      if (currentPage <= 3) {
        start = 1;
        end = 5;
      } else if (currentPage >= totalPages - 2) {
        start = totalPages - 4;
        end = totalPages;
      }

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
    }

    return pages;
  };

  const pages = getPageNumbers();

  return (
    <div className="flex items-center justify-center gap-3 my-8 font-button select-none">
      {/* Subtle Previous Arrow */}
      {currentPage > 1 && (
        <button
          onClick={() => handlePageClick(currentPage - 1)}
          className="px-2 py-1 text-sm font-bold text-[#64748B] hover:text-[#0D9488] transition-colors cursor-pointer flex items-center justify-center"
          title="Previous Page"
          aria-label="Previous Page"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
      )}

      {/* Page Numbers */}
      {pages.map((page) => {
        const isActive = page === currentPage;
        return (
          <button
            key={page}
            onClick={() => handlePageClick(page)}
            className={`relative px-3 py-1.5 text-sm transition-colors cursor-pointer flex flex-col items-center ${
              isActive
                ? 'font-black text-[#0D9488]'
                : 'font-bold text-[#0F172A] hover:text-[#0D9488]'
            }`}
          >
            <span>{page}</span>
            {isActive && (
              <span className="absolute bottom-0 left-1 right-1 h-0.5 bg-[#0D9488] rounded-full animate-in fade-in duration-200" />
            )}
          </button>
        );
      })}

      {/* Subtle Next Arrow */}
      {currentPage < totalPages && (
        <button
          onClick={() => handlePageClick(currentPage + 1)}
          className="px-2 py-1 text-sm font-bold text-[#64748B] hover:text-[#0D9488] transition-colors cursor-pointer flex items-center justify-center"
          title="Next Page"
          aria-label="Next Page"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
