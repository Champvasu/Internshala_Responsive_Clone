import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'internshala_bookmarks';

function readStorage() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

/**
 * Persists bookmarked internship IDs in localStorage.
 * Provides toggle, check, and count helpers.
 */
export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState(readStorage);

  // Stay in sync with other tabs
  useEffect(() => {
    const handler = (e) => {
      if (e.key === STORAGE_KEY) setBookmarks(readStorage());
    };
    window.addEventListener('storage', handler);
    return () => window.removeEventListener('storage', handler);
  }, []);

  const persist = (next) => {
    setBookmarks(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const toggle = useCallback((id) => {
    setBookmarks((prev) => {
      const strId = String(id);
      const next = prev.includes(strId)
        ? prev.filter((b) => b !== strId)
        : [...prev, strId];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const isBookmarked = useCallback(
    (id) => bookmarks.includes(String(id)),
    [bookmarks]
  );

  return { bookmarks, toggle, isBookmarked, count: bookmarks.length };
}
