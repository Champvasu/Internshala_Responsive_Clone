import { useState } from 'react';
import { useFilterStore } from '../../store/filterStore';

const SHOW_LIMIT = 6;

/**
 * Location filter checkboxes with "Work from home" pinned at top.
 * Shows first 6 city options, with "View more" toggle.
 */
export default function LocationFilter({ locations: options = [] }) {
  const { locations: selected, toggleLocation, workFromHome, toggleWFH } = useFilterStore();
  const [expanded, setExpanded] = useState(false);

  const cityOptions = options.filter(
    (l) => !l.toLowerCase().includes('work from home')
  );
  const visible = expanded ? cityOptions : cityOptions.slice(0, SHOW_LIMIT);
  const hiddenCount = cityOptions.length - SHOW_LIMIT;

  return (
    <div className="space-y-2">
      {/* WFH always at top */}
      <label htmlFor="loc-wfh" className="flex items-center gap-2 cursor-pointer group">
        <input
          id="loc-wfh"
          type="checkbox"
          className="filter-checkbox"
          checked={workFromHome}
          onChange={toggleWFH}
        />
        <span className="text-sm text-gray-700 group-hover:text-brand-500 transition-colors">
          Work from Home
        </span>
      </label>

      {/* City options */}
      {cityOptions.length === 0 ? (
        <p className="text-xs text-gray-400 italic">Loading…</p>
      ) : (
        <>
          {visible.map((loc) => (
            <label key={loc} htmlFor={`loc-${loc}`} className="flex items-center gap-2 cursor-pointer group">
              <input
                id={`loc-${loc}`}
                type="checkbox"
                className="filter-checkbox"
                checked={selected.includes(loc)}
                onChange={() => toggleLocation(loc)}
              />
              <span className="text-sm text-gray-700 group-hover:text-brand-500 transition-colors line-clamp-1">
                {loc}
              </span>
            </label>
          ))}

          {hiddenCount > 0 && (
            <button
              type="button"
              onClick={() => setExpanded((e) => !e)}
              className="text-xs font-semibold text-brand-500 hover:underline mt-1"
            >
              {expanded ? '− Show less' : `+ View more (${hiddenCount})`}
            </button>
          )}
        </>
      )}
    </div>
  );
}
