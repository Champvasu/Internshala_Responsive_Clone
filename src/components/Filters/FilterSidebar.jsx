import { useFilterStore } from '../../store/filterStore';
import { useInternships } from '../../hooks/useInternships';
import { useFilterOptions } from '../../hooks/useFilterOptions';

const STIPEND_OPTIONS = [
  { value: 'any',        label: 'Any' },
  { value: '0-5000',     label: '₹0 – ₹5,000 /mo' },
  { value: '5000-10000', label: '₹5,000 – ₹10,000 /mo' },
  { value: '10000+',     label: '₹10,000+ /mo' },
  { value: '20000+',     label: '₹20,000+ /mo' },
];

function SectionTitle({ children }) {
  return <h3 className="sidebar-section-title">{children}</h3>;
}

function CheckboxRow({ id, label, checked, onChange }) {
  return (
    <label htmlFor={id} className="flex items-center gap-2 cursor-pointer group">
      <input
        id={id}
        type="checkbox"
        className="filter-checkbox"
        checked={checked}
        onChange={onChange}
      />
      <span className="text-sm text-gray-700 group-hover:text-brand-500 transition-colors line-clamp-1">
        {label}
      </span>
    </label>
  );
}

export default function FilterSidebar() {
  const {
    workFromHome, toggleWFH,
    profiles, toggleProfile,
    locations, toggleLocation,
    durations, toggleDuration,
    stipend, setStipend,
    clearAll,
  } = useFilterStore();

  const { data: allInternships = [] } = useInternships();

  // All option lists derived from live API data via useFilterOptions
  const { profiles: uniqueProfiles, locations: uniqueLocations, durations: uniqueDurations } =
    useFilterOptions(allInternships);

  const hasActiveFilters =
    workFromHome ||
    profiles.length > 0 ||
    locations.length > 0 ||
    durations.length > 0 ||
    stipend !== 'any';

  return (
    <aside className="w-full space-y-3">
      {/* Clear all */}
      {hasActiveFilters && (
        <button
          onClick={clearAll}
          className="w-full text-sm text-brand-500 font-semibold hover:underline text-left px-1"
        >
          Clear all filters
        </button>
      )}

      {/* Work From Home toggle */}
      <div className="sidebar-section">
        <CheckboxRow
          id="wfh-toggle"
          label="Work from Home"
          checked={workFromHome}
          onChange={toggleWFH}
        />
      </div>

      {/* Profile / Role */}
      <div className="sidebar-section">
        <SectionTitle>Profile</SectionTitle>
        <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
          {uniqueProfiles.length === 0 ? (
            <p className="text-xs text-gray-400">Loading profiles…</p>
          ) : (
            uniqueProfiles.map((p) => (
              <CheckboxRow
                key={p}
                id={`profile-${p}`}
                label={p}
                checked={profiles.includes(p)}
                onChange={() => toggleProfile(p)}
              />
            ))
          )}
        </div>
      </div>

      {/* Location */}
      <div className="sidebar-section">
        <SectionTitle>Location</SectionTitle>
        <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
          {uniqueLocations.length === 0 ? (
            <p className="text-xs text-gray-400">Loading locations…</p>
          ) : (
            uniqueLocations.map((loc) => (
              <CheckboxRow
                key={loc}
                id={`loc-${loc}`}
                label={loc}
                checked={locations.includes(loc)}
                onChange={() => toggleLocation(loc)}
              />
            ))
          )}
        </div>
      </div>

      {/* Duration — options derived from live data */}
      <div className="sidebar-section">
        <SectionTitle>Duration</SectionTitle>
        <div className="space-y-2">
          {uniqueDurations.length === 0 ? (
            <p className="text-xs text-gray-400">Loading durations…</p>
          ) : (
            uniqueDurations.map((d) => (
              <CheckboxRow
                key={d}
                id={`dur-${d}`}
                label={d}
                checked={durations.includes(d)}
                onChange={() => toggleDuration(d)}
              />
            ))
          )}
        </div>
      </div>

      {/* Stipend */}
      <div className="sidebar-section">
        <SectionTitle>Stipend (per month)</SectionTitle>
        <div className="space-y-2">
          {STIPEND_OPTIONS.map((opt) => (
            <label key={opt.value} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="radio"
                name="stipend"
                value={opt.value}
                className="filter-checkbox"
                checked={stipend === opt.value}
                onChange={() => setStipend(opt.value)}
              />
              <span className="text-sm text-gray-700 group-hover:text-brand-500 transition-colors">
                {opt.label}
              </span>
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
}
