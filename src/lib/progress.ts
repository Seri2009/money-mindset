import { useCallback, useEffect, useState } from 'react';

// Small wrapper around localStorage. Progress lives in the reader's own browser:
// no accounts, nothing sent anywhere.
const read = <T,>(key: string, fallback: T): T => {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

const write = (key: string, value: unknown) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent('mm-storage', { detail: key }));
  } catch {
    /* storage unavailable (private mode): progress just isn't saved */
  }
};

export function useStoredState<T>(key: string, fallback: T): [T, (v: T) => void] {
  const [value, setValue] = useState<T>(() => read(key, fallback));
  useEffect(() => {
    const sync = (e: Event) => {
      const k = (e as CustomEvent).detail ?? (e as StorageEvent).key;
      if (k === key) setValue(read(key, fallback));
    };
    window.addEventListener('mm-storage', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('mm-storage', sync);
      window.removeEventListener('storage', sync);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  const set = useCallback((v: T) => { setValue(v); write(key, v); }, [key]);
  return [value, set];
}

/** Local calendar date as YYYY-MM-DD (not UTC). */
export const todayKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export const addDays = (key: string, n: number) => {
  const [y, m, d] = key.split('-').map(Number);
  return todayKey(new Date(y, m - 1, d + n));
};

// ----- Reading progress (learning paths) -----
export const READ_KEY = 'mm-read-articles';
export const useReadArticles = () => useStoredState<string[]>(READ_KEY, []);

// ----- Daily challenge -----
export const CHALLENGE_KEY = 'mm-challenge-days';
export const useChallengeDays = () => useStoredState<string[]>(CHALLENGE_KEY, []);

export const currentStreak = (days: string[]) => {
  const set = new Set(days);
  let day = todayKey();
  if (!set.has(day)) day = addDays(day, -1); // streak still alive until today ends
  let n = 0;
  while (set.has(day)) { n++; day = addDays(day, -1); }
  return n;
};

export const bestStreak = (days: string[]) => {
  const sorted = [...new Set(days)].sort();
  let best = 0, run = 0, prev = '';
  for (const d of sorted) {
    run = prev && addDays(prev, 1) === d ? run + 1 : 1;
    best = Math.max(best, run);
    prev = d;
  }
  return best;
};
