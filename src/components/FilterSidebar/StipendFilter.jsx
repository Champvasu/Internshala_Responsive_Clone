import { useFilterStore } from '../../store/filterStore';

const OPTIONS = [
  { value: 'any',        label: 'Any stipend' },
  { value: '0-5000',     label: '₹0 – ₹5,000' },
  { value: '5000-10000', label: '₹5,000 – ₹10,000' },
  { value: '10000+',     label: '₹10,000+' },
  { value: '20000+',     label: '₹20,000+' },
];

/**
 * Stipend radio filter — only one range selectable at a time.
 */
export default function StipendFilter() {
  const { stipend, setStipend } = useFilterStore();

  return (
    <div className="space-y-2">
      {OPTIONS.map((opt) => (
        <label
          key={opt.value}
          htmlFor={`stipend-${opt.value}`}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <input
            id={`stipend-${opt.value}`}
            type="radio"
            name="stipend-filter"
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
  );
}
