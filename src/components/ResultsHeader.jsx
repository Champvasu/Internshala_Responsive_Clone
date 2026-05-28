import { useFilterStore } from '../store/filterStore';
import { useBookmarks } from '../hooks/useBookmarks';

/**
 * Premium Results Header
 * - Large modern container
 * - Better spacing
 * - Professional UI
 * - Improved Saved toggle
 * - Modern Sort dropdown
 */

export default function ResultsHeader({
  totalCount,
  filteredCount,
  isLoading,
}) {
  const {
    sortBy,
    setSortBy,
    savedOnly,
    toggleSavedOnly,
  } = useFilterStore();

  const { count: bookmarkCount } = useBookmarks();

  return (
    <div className="flex items-center justify-end gap-4 flex-wrap bg-white py-10 px-6 md:py-8 md:px-8 border border-[#E0E0E0] rounded-xl shadow-sm min-h-[60px] min-w-[825px]">
      {/* RIGHT SIDE */}
      <div className="flex items-center gap-4 flex-wrap">

        {/* SAVED ONLY BUTTON */}
        <button
          type="button"
          onClick={toggleSavedOnly}
          disabled={isLoading}
          aria-pressed={savedOnly}
          className={`
            inline-flex items-center gap-2
            px-4 py-2.5
            rounded-xl
            text-sm font-semibold
            border transition-all duration-200
            cursor-pointer select-none
            shadow-sm

            ${savedOnly
              ? 'bg-rose-50 border-rose-200 text-rose-600'
              : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
            }
          `}
        >
          {/* HEART ICON */}
          <svg
            className={`
              w-4 h-4 transition-all
              ${savedOnly
                ? 'fill-rose-500 text-rose-500 animate-pulse'
                : 'text-gray-400'
              }
            `}
            fill={savedOnly ? 'currentColor' : 'none'}
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>

          <span>Saved Only</span>

          {/* BOOKMARK COUNT */}
          {bookmarkCount > 0 && (
            <span
              className={`
                inline-flex items-center justify-center
                min-w-[20px] h-5 px-1.5
                rounded-full
                text-[11px] font-bold
                ${savedOnly
                  ? 'bg-rose-500 text-white'
                  : 'bg-gray-200 text-gray-700'
                }
              `}
            >
              {bookmarkCount}
            </span>
          )}
        </button>

        {/* SORT DROPDOWN */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          disabled={isLoading}
          aria-label="Sort internships"
          className="
            px-4 py-2.5 m-2
            text-sm font-semibold
            border border-gray-200
            rounded-xl
            bg-gray-50
            text-gray-700
            cursor-pointer
            shadow-sm
            transition-all duration-200

            hover:bg-gray-100
            focus:outline-none
            focus:ring-2
            focus:ring-blue-500
          "
        >
          <option value="relevant">Most Relevant</option>
          <option value="newest">Newest First</option>
          <option value="stipend">Highest Stipend</option>
        </select>
      </div>
    </div>
  );
}   