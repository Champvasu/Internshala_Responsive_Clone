import { useEffect } from 'react';

const ITEMS_PER_PAGE = 10;

/**
 * Pagination controls with ellipsis for large page counts.
 * Resets to page 1 whenever the total list changes (filter applied).
 *
 * @param {number}   totalItems   - total filtered list length
 * @param {number}   currentPage  - controlled from parent
 * @param {Function} onPageChange - (newPage: number) => void
 */
export default function Pagination({ totalItems, currentPage, onPageChange }) {
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);
  if (totalPages <= 1) return null;

  const getPages = () => {
    if (totalPages <= 5) return Array.from({ length: totalPages }, (_, i) => i + 1);
    const pages = [];
    const WING = 1;
    pages.push(1);
    if (currentPage > WING + 2) pages.push('…');
    for (
      let i = Math.max(2, currentPage - WING);
      i <= Math.min(totalPages - 1, currentPage + WING);
      i++
    ) {
      pages.push(i);
    }
    if (currentPage < totalPages - WING - 1) pages.push('…');
    pages.push(totalPages);
    return pages;
  };

  const pages = getPages();

  const go = (p) => {
    if (p < 1 || p > totalPages) return;
    onPageChange(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const btnBase =
    'min-w-[36px] h-9 px-2.5 flex items-center justify-center rounded-lg text-sm font-medium transition-colors';
  const active = `${btnBase} bg-brand-500 text-white`;
  const inactive = `${btnBase} text-gray-600 hover:bg-gray-100 border border-gray-200`;
  const arrow = `${btnBase} text-gray-500 hover:bg-gray-100 border border-gray-200`;
  const disabled = `${btnBase} text-gray-300 border border-gray-100 cursor-not-allowed`;

  return (
    <nav
      className="flex items-center justify-center gap-1.5 mt-10 md:mt-12 flex-wrap"
      aria-label="Pagination"
    >
      {/* Previous */}
      <button
        onClick={() => go(currentPage - 1)}
        disabled={currentPage === 1}
        className={currentPage === 1 ? disabled : arrow}
        aria-label="Previous page"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Page numbers */}
      {pages.map((p, i) =>
        p === '…' ? (
          <span key={`ellipsis-${i}`} className="px-1 text-gray-400 text-sm">
            …
          </span>
        ) : (
          <button
            key={p}
            onClick={() => go(p)}
            className={p === currentPage ? active : inactive}
            aria-label={`Page ${p}`}
            aria-current={p === currentPage ? 'page' : undefined}
          >
            {p}
          </button>
        )
      )}

      {/* Next */}
      <button
        onClick={() => go(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={currentPage === totalPages ? disabled : arrow}
        aria-label="Next page"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </nav>
  );
}

export { ITEMS_PER_PAGE };
