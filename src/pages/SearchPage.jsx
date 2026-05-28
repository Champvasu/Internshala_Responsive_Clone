import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import { useInternships } from '../hooks/useInternships';
import { useFilteredInternships } from '../hooks/useFilteredInternships';
import { useUrlSync } from '../hooks/useUrlSync';
import { useFilterStore } from '../store/filterStore';

import FilterSidebar from '../components/FilterSidebar/FilterSidebar.jsx';
import ActiveFilterChips from '../components/ActiveFilterChips/ActiveFilterChips.jsx';
import InternshipCard from '../components/InternshipCard/InternshipCard.jsx';
import SkeletonCard from '../components/SkeletonCard.jsx';
import EmptyState from '../components/EmptyState.jsx';
import ResultsHeader from '../components/ResultsHeader.jsx';
import Pagination, { ITEMS_PER_PAGE } from '../components/Pagination.jsx';
import MobileFilterDrawer from '../components/MobileFilterDrawer.jsx';
import ErrorBanner from '../components/ErrorBanner.jsx';

export default function SearchPage() {
  // ── Sync URL params ↔ Zustand store ──────────────────────────
  useUrlSync();

  // ── Data Fetching ─────────────────────────────────────────────
  const { data: allInternships = [], isLoading, isError, error, refetch } = useInternships();
  const filteredInternships = useFilteredInternships(allInternships);

  // ── Pagination State ──────────────────────────────────────────
  const [currentPage, setCurrentPage] = useState(1);

  // Reset to page 1 whenever any filters in the store change
  const profiles = useFilterStore((s) => s.profiles);
  const locations = useFilterStore((s) => s.locations);
  const durations = useFilterStore((s) => s.durations);
  const stipend = useFilterStore((s) => s.stipend);
  const workFromHome = useFilterStore((s) => s.workFromHome);
  const savedOnly = useFilterStore((s) => s.savedOnly);
  const search = useFilterStore((s) => s.search);

  useEffect(() => {
    setCurrentPage(1);
  }, [profiles, locations, durations, stipend, workFromHome, savedOnly, search]);

  const pageInternships = filteredInternships.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // ── Active Filter Count for Mobile FAB Badge ──────────────────
  const activeFilterCount = useFilterStore(
    (s) =>
      s.profiles.length +
      s.locations.length +
      s.durations.length +
      (s.stipend !== 'any' ? 1 : 0) +
      (s.workFromHome ? 1 : 0) +
      (s.savedOnly ? 1 : 0)
  );

  // ── Mobile Drawer Open State ──────────────────────────────────
  const [isMobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // ── Keyboard Arrow Navigation between filter checkboxes ──────
  useEffect(() => {
    const handleChecklistArrowNav = (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        const active = document.activeElement;
        if (active && active.classList.contains('filter-checkbox')) {
          e.preventDefault();
          const checkboxes = Array.from(document.querySelectorAll('.filter-checkbox'));
          const idx = checkboxes.indexOf(active);
          if (idx !== -1) {
            const nextIdx = e.key === 'ArrowDown'
              ? (idx + 1) % checkboxes.length
              : (idx - 1 + checkboxes.length) % checkboxes.length;
            checkboxes[nextIdx]?.focus();
          }
        }
      }
    };
    window.addEventListener('keydown', handleChecklistArrowNav);
    return () => window.removeEventListener('keydown', handleChecklistArrowNav);
  }, []);

  return (
    <div className="min-h-screen">
      <div className="page-layout">
        {/* Desktop Sidebar (Hidden on mobile) */}
        <aside className="sidebar">
          <div className="sticky top-[88px]">
            <FilterSidebar internships={allInternships} />
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="results-area">

          {/* Graceful Degradation: Warning Alert Bar if API fails but React Query has cached data */}
          {isError && allInternships.length > 0 && (
            <div className="mb-6 p-3.5 bg-amber-50 border border-amber-200 rounded-xl text-xs md:text-sm text-amber-800 flex items-center justify-between gap-3 shadow-sm">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 shrink-0 text-amber-600 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <span>Using cached results from your last successful session due to a network connection failure.</span>
              </div>
              <button
                type="button"
                onClick={refetch}
                className="px-3 py-1 bg-amber-600 text-white rounded-lg hover:bg-amber-700 font-bold cursor-pointer shrink-0 transition-colors text-xs"
              >
                Retry
              </button>
            </div>
          )}

          {/* Results Header (Count & Sort & Bookmarks filter) */}
          <div className="mb-8 md:mb-10">
            <ResultsHeader
              totalCount={allInternships.length}
              filteredCount={filteredInternships.length}
              isLoading={isLoading}
            />
          </div>

          {/* Active Filter Chips (Animated Row with dismissible items and Clear All) */}
          <ActiveFilterChips />

          {/* Full Error State Banner (when no cache data is available) */}
          {isError && allInternships.length === 0 && (
            <ErrorBanner error={error} onRetry={refetch} />
          )}

          {/* Loading Skeletons */}
          {isLoading && (
            <div className="flex flex-col gap-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          )}

          {/* Internship Card List with Framer Motion layout animations */}
          {!isLoading && (!isError || allInternships.length > 0) && (
            <>
              {filteredInternships.length === 0 ? (
                <EmptyState internships={allInternships} />
              ) : (
                <>
                  <AnimatePresence mode="popLayout">
                    <motion.div layout className="flex flex-col gap-4">
                      {pageInternships.map((internship, i) => (
                        <motion.div
                          key={internship.id}
                          layout
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.96 }}
                          transition={{
                            type: 'spring',
                            stiffness: 300,
                            damping: 30,
                            delay: Math.min(i * 0.03, 0.25),
                          }}
                        >
                          <InternshipCard internship={internship} />
                        </motion.div>
                      ))}
                    </motion.div>
                  </AnimatePresence>

                  {/* Pagination Controls */}
                  <Pagination
                    totalItems={filteredInternships.length}
                    currentPage={currentPage}
                    onPageChange={setCurrentPage}
                  />
                </>
              )}
            </>
          )}
        </main>
      </div>

      {/* Mobile Filter Slide-up Drawer */}
      <MobileFilterDrawer
        open={isMobileDrawerOpen}
        onClose={() => setMobileDrawerOpen(false)}
        internships={allInternships}
      />

      {/* Floating Action Button (FAB) for mobile view only */}
      <button
        type="button"
        className="mobile-filter-fab"
        onClick={() => setMobileDrawerOpen(true)}
        aria-label="Open filter options"
      >
        <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z"
          />
        </svg>
        <span>Filters</span>
        {activeFilterCount > 0 && (
          <span className="fab-badge animate-bounce-subtle">{activeFilterCount}</span>
        )}
      </button>
    </div>
  );
}
