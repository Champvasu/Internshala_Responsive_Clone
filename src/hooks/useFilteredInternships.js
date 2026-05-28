import { useMemo } from 'react';
import { useFilterStore } from '../store/filterStore';
import { useDebounce } from './useDebounce';
import { useBookmarks } from './useBookmarks';

/**
 * Pure client-side filter + sort logic.
 * Accepts a flat normalized internship array and returns
 * the filtered + sorted subset based on Zustand filter state.
 *
 * Separated from data-fetching so it can be tested in isolation
 * and reused across multiple consumers.
 *
 * @param {Array} internships - Full normalized internship list
 * @returns {Array} Filtered and sorted internship list
 */
export function useFilteredInternships(internships = []) {
  const { search, profiles, locations, durations, stipend, workFromHome, savedOnly, sortBy } =
    useFilterStore();

  const { bookmarks } = useBookmarks();

  // Debounce the search input so we don't recompute on every keystroke
  const debouncedSearch = useDebounce(search, 300);

  return useMemo(() => {
    let list = [...internships];

    // ── Saved Only filter ─────────────────────────────────────────
    if (savedOnly) {
      list = list.filter((i) => bookmarks.includes(String(i.id)));
    }

    // ── Text search ───────────────────────────────────────────────
    if (debouncedSearch.trim()) {
      const q = debouncedSearch.trim().toLowerCase();
      list = list.filter(
        (i) =>
          i.title?.toLowerCase().includes(q) ||
          i.companyName?.toLowerCase().includes(q) ||
          i.profileName?.toLowerCase().includes(q)
      );
    }

    // ── Profile filter (exact match from sidebar options) ─────────
    if (profiles.length > 0) {
      list = list.filter((i) => profiles.includes(i.profileName));
    }

    // ── Location filter (exact match) ─────────────────────────────
    if (locations.length > 0) {
      list = list.filter((i) =>
        i.locations.some((loc) => locations.includes(loc))
      );
    }

    // ── Duration filter (exact match) ─────────────────────────────
    if (durations.length > 0) {
      list = list.filter((i) => durations.includes(i.duration));
    }

    // ── Stipend filter ────────────────────────────────────────────
    if (stipend !== 'any') {
      list = list.filter((i) => {
        const v = Number(i.stipendValue) || 0;
        if (stipend === '0-5000')     return v < 5000;
        if (stipend === '5000-10000') return v >= 5000 && v < 10000;
        if (stipend === '10000+')     return v >= 10000;
        if (stipend === '20000+')     return v >= 20000;
        return true;
      });
    }

    // ── WFH filter ────────────────────────────────────────────────
    if (workFromHome) {
      list = list.filter((i) => i.isWorkFromHome);
    }

    // ── Sort ──────────────────────────────────────────────────────
    if (sortBy === 'stipend') {
      list = list.slice().sort((a, b) => (Number(b.stipendValue) || 0) - (Number(a.stipendValue) || 0));
    } else if (sortBy === 'newest') {
      // postedDaysAgo is a string like "3 days ago" — use id as a proxy (higher = newer)
      list = list.slice().sort((a, b) => (Number(b.id) || 0) - (Number(a.id) || 0));
    }
    // 'relevant' keeps original API order

    return list;
  }, [internships, debouncedSearch, profiles, locations, durations, stipend, workFromHome, savedOnly, bookmarks, sortBy]);
}
