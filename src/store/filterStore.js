import { create } from 'zustand';

export const useFilterStore = create((set) => ({
  search: '',
  profiles: [],       // string[] — profile/role names
  locations: [],      // string[] — city names
  durations: [],      // string[] — e.g. '1 Month', '2 Months'
  stipend: 'any',     // 'any' | '0-5000' | '5000-10000' | '10000+' | '20000+'
  workFromHome: false,
  savedOnly: false,
  sortBy: 'relevant', // 'relevant' | 'newest' | 'stipend'

  setSearch: (v) => set({ search: v }),

  toggleProfile: (v) =>
    set((s) => ({
      profiles: s.profiles.includes(v)
        ? s.profiles.filter((x) => x !== v)
        : [...s.profiles, v],
    })),

  toggleLocation: (v) =>
    set((s) => ({
      locations: s.locations.includes(v)
        ? s.locations.filter((x) => x !== v)
        : [...s.locations, v],
    })),

  toggleDuration: (v) =>
    set((s) => ({
      durations: s.durations.includes(v)
        ? s.durations.filter((x) => x !== v)
        : [...s.durations, v],
    })),

  setStipend: (v) => set({ stipend: v }),

  toggleWFH: () => set((s) => ({ workFromHome: !s.workFromHome })),
  setWFH: (v) => set({ workFromHome: v }),

  toggleSavedOnly: () => set((s) => ({ savedOnly: !s.savedOnly })),
  setSavedOnly: (v) => set({ savedOnly: v }),

  setSortBy: (v) => set({ sortBy: v }),

  clearAll: () =>
    set({
      search: '',
      profiles: [],
      locations: [],
      durations: [],
      stipend: 'any',
      workFromHome: false,
      savedOnly: false,
      sortBy: 'relevant',
    }),


  removeFilter: (type, value) =>
    set((s) => {
      switch (type) {
        case 'search':
          return { search: '' };
        case 'profile':
          return { profiles: s.profiles.filter((x) => x !== value) };
        case 'location':
          return { locations: s.locations.filter((x) => x !== value) };
        case 'duration':
          return { durations: s.durations.filter((x) => x !== value) };
        case 'stipend':
          return { stipend: 'any' };
        case 'wfh':
          return { workFromHome: false };
        case 'savedOnly':
          return { savedOnly: false };
        default:
          return s;
      }
    }),
}));

