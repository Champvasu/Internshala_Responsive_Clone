/**
 * Formats a raw stipend value into a human-readable string.
 * @param {string|number} salary  - e.g. "15000", 15000, "Performance based", "Unpaid"
 * @param {number}        value   - numeric value for threshold checks
 * @returns {string}
 */
export function formatStipend(salary, value) {
  if (!salary && !value) return 'Unpaid';

  const str = String(salary).trim();

  // Already a descriptive string (not purely numeric)
  if (isNaN(Number(str.replace(/[₹,\s/month]/gi, ''))) && str !== '') return str;

  const num = value ?? Number(str.replace(/[₹,]/g, ''));
  if (!num || num === 0) return 'Unpaid';

  // Format with Indian locale
  const formatted = new Intl.NumberFormat('en-IN').format(num);
  return `₹${formatted} /month`;
}

/**
 * Returns true if the stipend value is "high" (≥10,000).
 * Used to colour the stipend badge green.
 */
export function isHighStipend(value) {
  return Number(value) >= 10000;
}
