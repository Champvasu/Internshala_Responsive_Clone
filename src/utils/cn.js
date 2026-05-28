/**
 * Lightweight className joiner (clsx-lite).
 * Accepts any mix of strings, arrays, or falsy values.
 * @param {...any} args
 * @returns {string}
 */
export function cn(...args) {
  return args
    .flat()
    .filter((x) => typeof x === 'string' && x.trim() !== '')
    .join(' ');
}
