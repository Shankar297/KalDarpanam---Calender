import localforage from 'localforage';

localforage.config({
  name: 'KalDarpanam',
  storeName: 'panchang_datasets'
});

/**
 * Loads calendar dataset for given year and language.
 * Network-first strategy: fetches fresh JSON and updates IndexedDB cache.
 * Offline fallback: reads from IndexedDB cache if network fetch is unavailable.
 */
export const loadCalendarDataset = async (year, lang = 'mr') => {
  const cacheKey = `calendar_${year}_${lang}_v2`;

  // 1. Network-first fetch for fresh updated dataset
  try {
    const res = await fetch(`./data/calendar_${year}_${lang}.json?v=${Date.now()}`);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        // Asynchronously update IndexedDB cache for offline use
        localforage.setItem(cacheKey, data).catch(err => console.warn("Cache write error:", err));
        return data;
      }
    }
  } catch (err) {
    console.info(`Network fetch unavailable for ${year}_${lang}, falling back to offline cache.`, err);
  }

  // 2. Offline fallback: Try IndexedDB cached dataset
  try {
    const cached = await localforage.getItem(cacheKey);
    if (cached && Array.isArray(cached) && cached.length > 0) {
      return cached;
    }
  } catch (err) {
    console.warn("IndexedDB read error:", err);
  }

  // 3. Secondary fallback to English dataset
  try {
    const fallbackRes = await fetch(`./data/calendar_${year}_en.json`);
    if (fallbackRes.ok) {
      const data = await fallbackRes.json();
      return data;
    }
  } catch (err) {
    console.error("Fallback dataset read failed:", err);
  }

  return [];
};
