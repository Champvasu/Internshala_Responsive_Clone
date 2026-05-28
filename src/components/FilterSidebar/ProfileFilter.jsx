import { useState } from 'react';
import { useFilterStore } from '../../store/filterStore';

const SHOW_LIMIT = 6;

/**
 * Profile filter checkboxes derived from live API data.
 * Shows first 6 options, with "View more" toggle.
 */
export default function ProfileFilter({ profiles: options = [] }) {
  const { profiles: selected, toggleProfile } = useFilterStore();
  const [expanded, setExpanded] = useState(false);

  const visible = expanded ? options : options.slice(0, SHOW_LIMIT);
  const hiddenCount = options.length - SHOW_LIMIT;

  return (
    <div className="space-y-2">
      {options.length === 0 ? (
        <p className="text-xs text-gray-400 italic">Loading…</p>
      ) : (
        <>
          {visible.map((name) => (
            <label key={name} htmlFor={`profile-${name}`} className="flex items-center gap-2 cursor-pointer group">
              <input
                id={`profile-${name}`}
                type="checkbox"
                className="filter-checkbox"
                checked={selected.includes(name)}
                onChange={() => toggleProfile(name)}
              />
              <span className="text-sm text-gray-700 group-hover:text-brand-500 transition-colors line-clamp-1">
                {name}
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
