import { motion, AnimatePresence } from 'framer-motion';
import FilterSidebar from './FilterSidebar/FilterSidebar.jsx';

/**
 * Mobile filter: fixed FAB (bottom-right) + slide-up bottom sheet.
 * Visible only on screens narrower than lg (1024px).
 */
export default function MobileFilterDrawer({ open, onClose, internships = [] }) {
  return (
    <>
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
              onClick={onClose}
              aria-hidden="true"
            />

            {/* Bottom sheet */}
            <motion.div
              key="sheet"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'tween', duration: 0.28 }}
              className="fixed inset-x-0 bottom-0 z-50 max-h-[85vh] overflow-y-auto
                         rounded-t-2xl bg-[#f5f7fa] p-5 lg:hidden shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-label="Internship filters"
            >
              {/* Sheet handle */}
              <div className="flex justify-center mb-4">
                <div className="w-10 h-1 rounded-full bg-gray-300" />
              </div>

              {/* Close button */}
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-base font-bold text-gray-800">Filters</h2>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-2 rounded-lg hover:bg-gray-200 transition-colors"
                  aria-label="Close filters"
                >
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <FilterSidebar internships={internships} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
