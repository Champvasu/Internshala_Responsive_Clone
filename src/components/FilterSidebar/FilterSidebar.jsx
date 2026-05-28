import { useFilterStore } from '../../store/filterStore';
import { useFilterOptions } from '../../hooks/useFilterOptions';
import FilterSection from './FilterSection.jsx';
import ProfileFilter from './ProfileFilter.jsx';
import LocationFilter from './LocationFilter.jsx';
import DurationFilter from './DurationFilter.jsx';
import StipendFilter from './StipendFilter.jsx';
import WFHToggle from './WFHToggle.jsx';

/**
 * Full filter sidebar with collapsible sections, "Clear all", and all filter types.
 * Accepts the full internship list to derive option lists via useFilterOptions.
 */
export default function FilterSidebar({ internships = [] }) {
  const {
    clearAll,
    profiles, locations, durations, stipend, workFromHome,
  } = useFilterStore();

  const { profiles: profileOptions, locations: locationOptions, durations: durationOptions } =
    useFilterOptions(internships);

  const hasActiveFilters =
    workFromHome ||
    profiles.length > 0 ||
    locations.length > 0 ||
    durations.length > 0 ||
    stipend !== 'any';

  return (
    <aside className="w-full" aria-label="Internship filters">
      {/* Header */}
      <div className="flex items-center justify-between mb-3 px-1">
        <h2 className="font-bold text-gray-800 text-base">Filters</h2>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearAll}
            className="text-xs font-semibold text-brand-500 hover:underline"
          >
            Clear all
          </button>
        )}
      </div>

      <div className="space-y-2">
        {/* Work from Home toggle — standalone section */}
        <div className="sidebar-section">
          <WFHToggle />
        </div>

        <FilterSection title="Profile" defaultOpen={true}>
          <ProfileFilter profiles={profileOptions} />
        </FilterSection>

        <FilterSection title="Location" defaultOpen={true}>
          <LocationFilter locations={locationOptions} />
        </FilterSection>

        <FilterSection title="Duration" defaultOpen={true}>
          <DurationFilter durations={durationOptions} />
        </FilterSection>

        <FilterSection title="Stipend (per month)" defaultOpen={true}>
          <StipendFilter />
        </FilterSection>
      </div>
    </aside>
  );
}
