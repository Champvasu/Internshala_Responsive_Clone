import { useMemo } from 'react';

/**
 * Derives unique, sorted filter options (profiles, locations, durations)
 * directly from the live API data — no hardcoded lists.
 *
 * @param {Array} internships - Normalized internship objects
 */
export function useFilterOptions(internships = []) {
  return useMemo(() => {
    const profiles = [
      ...new Set(
        internships
          .map((i) => i.profileName)
          .filter(Boolean)
      ),
    ].sort();

    const locations = [
      ...new Set(
        internships
          .flatMap((i) => i.locations)
          .filter((l) => l && !l.toLowerCase().includes('work from home'))
      ),
    ].sort();

    const durations = [
      ...new Set(
        internships
          .map((i) => i.duration)
          .filter(Boolean)
      ),
    ].sort((a, b) => {
      // Sort numerically: "1 Month" < "2 Months" < "6 Months"
      const num = (s) => parseInt(s) || 0;
      return num(a) - num(b);
    });

    return { profiles, locations, durations };
  }, [internships]);
}
