import { motion, AnimatePresence } from 'framer-motion';
import { useFilterStore } from '../../store/filterStore';

const STIPEND_LABELS = {
  'any': null,
  '0-5000': '₹0–₹5k /mo',
  '5000-10000': '₹5k–₹10k /mo',
  '10000+': '₹10k+ /mo',
  '20000+': '₹20k+ /mo',
};

/**
 * Row of dismissible chips showing every active filter.
 * Animates in/out with Framer Motion layout animation.
 */
export default function ActiveFilterChips() {
  const {
    profiles,
    locations,
    durations,
    stipend,
    workFromHome,
    savedOnly,
    search,
    removeFilter,
    clearAll,
  } = useFilterStore();

  const chips = [
    ...(savedOnly ? [{ id: 'savedOnly', type: 'savedOnly', label: '❤️ Saved Only' }] : []),
    ...(workFromHome ? [{ id: 'wfh', type: 'wfh', label: '🏠 Work from Home' }] : []),
    ...(search.trim() ? [{ id: 'search', type: 'search', label: `🔍 "${search}"` }] : []),
    ...profiles.map((v) => ({ id: `profile-${v}`, type: 'profile', value: v, label: v })),
    ...locations.map((v) => ({ id: `loc-${v}`, type: 'location', value: v, label: v })),
    ...durations.map((v) => ({ id: `dur-${v}`, type: 'duration', value: v, label: v })),
    ...(stipend !== 'any' && STIPEND_LABELS[stipend]
      ? [{ id: 'stipend', type: 'stipend', label: STIPEND_LABELS[stipend] }]
      : []),
  ];

  if (chips.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2 mb-6" role="list" aria-label="Active filters">
      <AnimatePresence>
        {chips.map((chip) => (
          <motion.button
            key={chip.id}
            layout
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.15 }}
            type="button"
            onClick={() => removeFilter(chip.type, chip.value)}
            className="filter-pill"
            aria-label={`Remove filter: ${chip.label}`}
            role="listitem"
          >
            {chip.label}
            <svg className="w-3 h-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}
                d="M6 18L18 6M6 6l12 12" />
            </svg>
          </motion.button>
        ))}

        {/* Clear all action chip at the end */}
        <motion.button
          key="clear-all-chip"
          layout
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.85 }}
          transition={{ duration: 0.15 }}
          type="button"
          onClick={clearAll}
          className="filter-pill bg-gray-600 hover:bg-gray-700 active:bg-gray-800"
          aria-label="Clear all filters"
        >
          Clear all
        </motion.button>
      </AnimatePresence>
    </div>
  );
}
