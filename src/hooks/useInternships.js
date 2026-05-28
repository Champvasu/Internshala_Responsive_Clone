import { useQuery } from '@tanstack/react-query';
import { fetchInternships } from '../api/internships';
import { normalizeInternships } from '../utils/normalizeData';

/**
 * Fetches ALL internships from the API and returns normalized data.
 * Pure data-fetching hook — filtering is handled by useFilteredInternships.js.
 */
export function useInternships() {
  return useQuery({
    queryKey: ['internships'],
    queryFn: async () => {
      const raw = await fetchInternships();
      const normalized = normalizeInternships(raw);
      if (import.meta.env.DEV) {
        console.log(`[useInternships] fetched ${normalized.length} internships`);
        if (normalized.length > 0) console.log('[useInternships] sample:', normalized[0]);
      }
      return normalized;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 2,
  });
}
