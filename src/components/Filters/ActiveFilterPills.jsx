import { useFilterStore } from '../../store/filterStore';

export default function ActiveFilterPills() {
  const { profiles, locations, durations, stipend, workFromHome, removeFilter } =
    useFilterStore();

  const pills = [
    ...(workFromHome ? [{ type: 'wfh', label: 'Work from Home' }] : []),
    ...profiles.map((p) => ({ type: 'profile', value: p, label: p })),
    ...locations.map((l) => ({ type: 'location', value: l, label: l })),
    ...durations.map((d) => ({ type: 'duration', value: d, label: d })),
    ...(stipend !== 'any' ? [{ type: 'stipend', label: `Stipend: ${stipend}` }] : []),
  ];

  if (pills.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2 mb-4">
      {pills.map((pill, i) => (
        <button
          key={i}
          onClick={() => removeFilter(pill.type, pill.value)}
          className="filter-pill"
          aria-label={`Remove filter: ${pill.label}`}
        >
          {pill.label}
          <svg className="w-3 h-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      ))}
    </div>
  );
}
