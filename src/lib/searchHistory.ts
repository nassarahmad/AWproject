const SEARCH_HISTORY_KEY = "aimowear.search_history";
const MAX_HISTORY_ITEMS = 10;

export function getSearchHistory(): string[] {
  try {
    if (typeof window !== "undefined" && typeof localStorage !== "undefined") {
      const raw = localStorage.getItem(SEARCH_HISTORY_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          return parsed.filter(
            (item): item is string => typeof item === "string" && item.trim().length > 0,
          );
        }
      }
    }
  } catch (e) {
    console.debug("Failed to read search history:", e);
  }
  return ["Carbon Tee", "Sculpt Hoodie", "Architect Overcoat", "Heavyweight Cotton", "Wool"];
}

export function saveSearchHistory(query: string): string[] {
  const trimmed = query.trim();
  if (!trimmed) return getSearchHistory();

  try {
    const current = getSearchHistory();
    // Remove duplicate if exists (case-insensitive check)
    const filtered = current.filter((item) => item.toLowerCase() !== trimmed.toLowerCase());
    const next = [trimmed, ...filtered].slice(0, MAX_HISTORY_ITEMS);

    if (typeof window !== "undefined" && typeof localStorage !== "undefined") {
      localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(next));
    }
    return next;
  } catch (e) {
    console.debug("Failed to save search history:", e);
    return [trimmed];
  }
}

export function removeSearchHistoryItem(query: string): string[] {
  try {
    const current = getSearchHistory();
    const next = current.filter((item) => item.toLowerCase() !== query.toLowerCase());

    if (typeof window !== "undefined" && typeof localStorage !== "undefined") {
      localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(next));
    }
    return next;
  } catch (e) {
    console.debug("Failed to remove search history item:", e);
    return [];
  }
}

export function clearSearchHistory(): string[] {
  try {
    if (typeof window !== "undefined" && typeof localStorage !== "undefined") {
      localStorage.removeItem(SEARCH_HISTORY_KEY);
    }
  } catch (e) {
    console.debug("Failed to clear search history:", e);
  }
  return [];
}
