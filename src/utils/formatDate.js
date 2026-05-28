import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import customParseFormat from 'dayjs/plugin/customParseFormat';

dayjs.extend(relativeTime);
dayjs.extend(customParseFormat);

/**
 * Returns "Apply by 20 Jun 2025" or "Apply by Today" style strings.
 * @param {string} applyBy  - raw date string from API
 * @returns {{ text: string, isUrgent: boolean }}
 */
export function formatApplyBy(applyBy) {
  if (!applyBy) return { text: '', isUrgent: false };

  const date = dayjs(applyBy, ['D MMM YYYY', 'YYYY-MM-DD', 'DD-MM-YYYY', 'MMM D, YYYY'], true);
  if (!date.isValid()) return { text: applyBy, isUrgent: false };

  const daysLeft = date.diff(dayjs(), 'day');
  const isUrgent = daysLeft >= 0 && daysLeft <= 7;

  let text;
  if (daysLeft < 0) {
    text = 'Expired';
  } else if (daysLeft === 0) {
    text = 'Apply by Today';
  } else if (daysLeft === 1) {
    text = 'Apply by Tomorrow';
  } else {
    text = `Apply by ${date.format('D MMM YYYY')}`;
  }

  return { text, isUrgent };
}

/**
 * Returns true if the internship was posted within the last 3 days.
 * @param {string} postedDaysAgo  - e.g. "2 days ago", "Just now", "1 week ago"
 */
export function isNewPosting(postedDaysAgo) {
  if (!postedDaysAgo) return false;
  const lower = postedDaysAgo.toLowerCase();
  if (lower.includes('just') || lower.includes('hour') || lower.includes('today')) return true;
  const match = lower.match(/(\d+)\s*day/);
  if (match) return parseInt(match[1]) <= 3;
  return false;
}

/**
 * Formats a start date string for display.
 * Returns "Immediately" for common "immediately" strings.
 */
export function formatStartDate(startDate) {
  if (!startDate) return 'Immediately';
  const lower = startDate.toLowerCase();
  if (lower.includes('immediate') || lower === '1') return 'Immediately';
  return startDate;
}
