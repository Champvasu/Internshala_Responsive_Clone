import { cn } from '../../utils/cn';
import { isHighStipend } from '../../utils/formatStipend';

/**
 * Displays the formatted stipend string.
 * Turns green when stipendValue ≥ ₹10,000/month.
 */
export default function StipendBadge({ stipend, stipendValue }) {
  const high = isHighStipend(stipendValue);

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 text-sm font-semibold',
        high ? 'text-green-600' : 'text-gray-700'
      )}
      title={high ? 'High stipend' : undefined}
    >
      {stipend || 'Unpaid'}
    </span>
  );
}
