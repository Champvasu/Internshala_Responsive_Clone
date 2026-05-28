import { useFilterStore } from '../../store/filterStore';

/**
 * Custom toggle switch for the Work from Home filter.
 */
export default function WFHToggle() {
  const { workFromHome, toggleWFH } = useFilterStore();

  return (
    <label htmlFor="wfh-toggle" className="flex items-center justify-between cursor-pointer">
      <span className="text-sm font-medium text-gray-700">Work from home</span>
      <button
        id="wfh-toggle"
        type="button"
        role="switch"
        aria-checked={workFromHome}
        onClick={toggleWFH}
        className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-1 ${
          workFromHome ? 'bg-brand-500' : 'bg-gray-300'
        }`}
      >
        <span
          className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-sm transition-transform duration-200 ${
            workFromHome ? 'translate-x-4' : 'translate-x-0.5'
          }`}
        />
      </button>
    </label>
  );
}
