import { useFilterStore } from '../../store/filterStore';

/**
 * Duration filter checkboxes derived from live API data.
 */
export default function DurationFilter({ durations: options = [] }) {
  const { durations: selected, toggleDuration } = useFilterStore();

  return (
    <div className="space-y-2">
      {options.length === 0 ? (
        <p className="text-xs text-gray-400 italic">Loading…</p>
      ) : (
        options.map((d) => (
          <label key={d} htmlFor={`dur-${d}`} className="flex items-center gap-2 cursor-pointer group">
            <input
              id={`dur-${d}`}
              type="checkbox"
              className="filter-checkbox"
              checked={selected.includes(d)}
              onChange={() => toggleDuration(d)}
            />
            <span className="text-sm text-gray-700 group-hover:text-brand-500 transition-colors">
              {d}
            </span>
          </label>
        ))
      )}
    </div>
  );
}
