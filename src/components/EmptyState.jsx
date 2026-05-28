import { useFilterStore } from '../store/filterStore';
import { useBookmarks } from '../hooks/useBookmarks';

function SadMagnifier() {
  return (
    <svg
      width="96"
      height="96"
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="38" cy="38" r="28" stroke="#e2e8f0" strokeWidth="6" fill="#f8fafc" />
      {/* sad eyes */}
      <circle cx="30" cy="34" r="3" fill="#94a3b8" />
      <circle cx="46" cy="34" r="3" fill="#94a3b8" />
      {/* sad mouth */}
      <path
        d="M30 46 Q38 40 46 46"
        stroke="#94a3b8"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* handle */}
      <line
        x1="59"
        y1="59"
        x2="82"
        y2="82"
        stroke="#cbd5e1"
        strokeWidth="7"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Empty state shown when no internships match the active filters.
 * Recommends which active filter is excluding the most results and lets the user dismiss it.
 */
export default function EmptyState({ internships = [] }) {
  const {
    clearAll,
    search,
    profiles,
    locations,
    durations,
    stipend,
    workFromHome,
    savedOnly,
    removeFilter,
    toggleWFH,
    toggleSavedOnly,
    setSearch,
  } = useFilterStore();

  const { bookmarks } = useBookmarks();

  // ── Helper to calculate result count IF we disable a single active filter ──
  const getFilteredCountExcept = (excludedKey, excludedValue = null) => {
    let list = [...internships];

    // Search
    if (excludedKey !== 'search' && search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (i) =>
          i.title?.toLowerCase().includes(q) ||
          i.companyName?.toLowerCase().includes(q) ||
          i.profileName?.toLowerCase().includes(q)
      );
    }

    // Profiles
    if (profiles.length > 0) {
      const activeProfiles = excludedKey === 'profile'
        ? profiles.filter((p) => p !== excludedValue)
        : profiles;
      if (activeProfiles.length > 0) {
        list = list.filter((i) => activeProfiles.includes(i.profileName));
      }
    }

    // Locations
    if (locations.length > 0) {
      const activeLocations = excludedKey === 'location'
        ? locations.filter((l) => l !== excludedValue)
        : locations;
      if (activeLocations.length > 0) {
        list = list.filter((i) =>
          i.locations.some((loc) => activeLocations.includes(loc))
        );
      }
    }

    // Durations
    if (durations.length > 0) {
      const activeDurations = excludedKey === 'duration'
        ? durations.filter((d) => d !== excludedValue)
        : durations;
      if (activeDurations.length > 0) {
        list = list.filter((i) => activeDurations.includes(i.duration));
      }
    }

    // Stipend
    if (excludedKey !== 'stipend' && stipend !== 'any') {
      list = list.filter((i) => {
        const v = Number(i.stipendValue) || 0;
        if (stipend === '0-5000') return v < 5000;
        if (stipend === '5000-10000') return v >= 5000 && v < 10000;
        if (stipend === '10000+') return v >= 10000;
        if (stipend === '20000+') return v >= 20000;
        return true;
      });
    }

    // WFH
    if (excludedKey !== 'wfh' && workFromHome) {
      list = list.filter((i) => i.isWorkFromHome);
    }

    // Saved Only
    if (excludedKey !== 'savedOnly' && savedOnly) {
      list = list.filter((i) => bookmarks.includes(String(i.id)));
    }

    return list.length;
  };

  // ── Gather all active filters ──
  const activeFilters = [];

  if (search.trim()) {
    activeFilters.push({
      key: 'search',
      label: `Search "${search}"`,
      remove: () => setSearch(''),
    });
  }
  profiles.forEach((p) => {
    activeFilters.push({
      key: 'profile',
      value: p,
      label: `Profile "${p}"`,
      remove: () => removeFilter('profile', p),
    });
  });
  locations.forEach((l) => {
    activeFilters.push({
      key: 'location',
      value: l,
      label: `Location "${l}"`,
      remove: () => removeFilter('location', l),
    });
  });
  durations.forEach((d) => {
    activeFilters.push({
      key: 'duration',
      value: d,
      label: `Duration "${d}"`,
      remove: () => removeFilter('duration', d),
    });
  });
  if (stipend !== 'any') {
    const labels = {
      '0-5000': 'Stipend ₹0-₹5k',
      '5000-10000': 'Stipend ₹5k-₹10k',
      '10000+': 'Stipend ₹10k+',
      '20000+': 'Stipend ₹20k+',
    };
    activeFilters.push({
      key: 'stipend',
      label: labels[stipend] || 'Stipend filter',
      remove: () => removeFilter('stipend'),
    });
  }
  if (workFromHome) {
    activeFilters.push({
      key: 'wfh',
      label: 'Work From Home',
      remove: () => toggleWFH(),
    });
  }
  if (savedOnly) {
    activeFilters.push({
      key: 'savedOnly',
      label: 'Saved Only',
      remove: () => toggleSavedOnly(),
    });
  }

  // ── Find which single active filter's exclusion yields the most results ──
  let bestFilter = null;
  let maxCount = 0;

  activeFilters.forEach((f) => {
    const count = getFilteredCountExcept(f.key, f.value);
    if (count > maxCount) {
      maxCount = count;
      bestFilter = f;
    }
  });

  return (
    <div className="flex flex-col items-center h-10 justify-center py-20 text-center px-4">
      <SadMagnifier />
      <h2 className="mt-6 text-xl font-bold text-gray-700">No internships found</h2>
      <p className="mt-2 text-sm text-gray-400 max-w-sm leading-relaxed">
        Try adjusting your filters or clearing your search to see more results.
      </p>

      {/* Smart Filter Exclusion Hint */}
      {bestFilter && maxCount > 0 && (
        <div className="mt-6 p-4 bg-rose-50 border border-rose-200/60 rounded-xl text-xs md:text-sm text-gray-700 max-w-md mx-auto shadow-sm">
          💡 Try removing the{' '}
          <button
            type="button"
            onClick={bestFilter.remove}
            className="font-bold text-brand-blue hover:text-brand-blue-dark hover:underline focus:outline-none cursor-pointer"
          >
            "{bestFilter.label}"
          </button>{' '}
          filter to see <span className="font-bold text-rose-600">{maxCount}</span> more result
          {maxCount !== 1 ? 's' : ''}.
        </div>
      )}

      <button
        type="button"
        onClick={clearAll}
        className="mt-6 btn-primary cursor-pointer hover:bg-brand-blue-dark"
      >
        Clear all filters
      </button>
    </div>
  );
}
