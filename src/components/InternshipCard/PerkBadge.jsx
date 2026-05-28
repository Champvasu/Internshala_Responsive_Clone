/**
 * A single perk/label chip inside an internship card.
 * Variant controls the colour scheme.
 */
export default function PerkBadge({ label, variant = 'gray' }) {
  const text = typeof label === 'string' ? label : label?.value || label?.text || '';
  if (!text) return null;

  const styles = {
    gray:   'bg-gray-100 text-gray-600',
    blue:   'bg-blue-50 text-blue-700',
    green:  'bg-green-50 text-green-700',
    orange: 'bg-orange-50 text-orange-700',
    purple: 'bg-purple-50 text-purple-700',
  };

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium ${styles[variant] ?? styles.gray}`}
    >
      {text}
    </span>
  );
}
