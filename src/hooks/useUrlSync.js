import { useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useFilterStore } from '../store/filterStore';

/**
 * Bi-directional URL ↔ Zustand filter sync.
 *
 * On mount:  reads URL search params and hydrates the Zustand store.
 * On change: whenever filters change, replaces the URL params
 *            (replace so Back button doesn't cycle through every filter state).
 *
 * Usage: call once inside the page that owns the filters.
 */
export function useUrlSync() {
  const [searchParams, setSearchParams] = useSearchParams();
  const store = useFilterStore();

  // Track whether initial hydration from URL has run
  const hydrated = useRef(false);

  // ── Hydrate from URL on mount (run once) ──────────────────────
  useEffect(() => {
    if (hydrated.current) return;
    hydrated.current = true;

    const p = searchParams;

    const searchVal = p.get('search');
    if (searchVal) store.setSearch(searchVal);

    const profilesVal = p.get('profiles');
    if (profilesVal) profilesVal.split(',').filter(Boolean).forEach((v) => store.toggleProfile(v));

    const locationsVal = p.get('locations');
    if (locationsVal) locationsVal.split(',').filter(Boolean).forEach((v) => store.toggleLocation(v));

    const durationsVal = p.get('durations');
    if (durationsVal) durationsVal.split(',').filter(Boolean).forEach((v) => store.toggleDuration(v));

    const stipendVal = p.get('stipend');
    if (stipendVal) store.setStipend(stipendVal);

    if (p.get('wfh') === '1') store.setWFH(true);
    if (p.get('saved') === '1') store.setSavedOnly(true);

    const sortVal = p.get('sort');
    if (sortVal) store.setSortBy(sortVal);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // intentionally empty — run once on mount

  // ── Write filters back to URL whenever they change ────────────
  useEffect(() => {
    // Don't overwrite URL before hydration completes (avoids clearing URL params on first render)
    if (!hydrated.current) return;

    const params = {};

    if (store.search)            params.search    = store.search;
    if (store.profiles.length)   params.profiles  = store.profiles.join(',');
    if (store.locations.length)  params.locations = store.locations.join(',');
    if (store.durations.length)  params.durations = store.durations.join(',');
    if (store.stipend !== 'any') params.stipend   = store.stipend;
    if (store.workFromHome)      params.wfh       = '1';
    if (store.savedOnly)         params.saved     = '1';
    if (store.sortBy !== 'relevant') params.sort  = store.sortBy;

    setSearchParams(params, { replace: true });
  }, [
    store.search,
    store.profiles,
    store.locations,
    store.durations,
    store.stipend,
    store.workFromHome,
    store.savedOnly,
    store.sortBy,
    setSearchParams,
  ]);
}
