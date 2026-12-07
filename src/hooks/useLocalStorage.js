import { useState, useCallback } from 'react';

const STORAGE_PREFIX = 'nadi-crm-';

/**
 * Hook state yang tersinkronisasi ke localStorage dengan dukungan reset ke nilai awal.
 * @template T
 * @param {string} key
 * @param {T} initialValue
 * @returns {[T, (value: T | ((prev: T) => T)) => void, () => void]}
 */
export function useLocalStorage(key, initialValue) {
  const storageKey = STORAGE_PREFIX + key;

  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      return raw !== null ? JSON.parse(raw) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = useCallback(
    (valueOrUpdater) => {
      setState((prev) => {
        const next = typeof valueOrUpdater === 'function' ? valueOrUpdater(prev) : valueOrUpdater;
        try {
          localStorage.setItem(storageKey, JSON.stringify(next));
        } catch {
          // Abaikan kegagalan storage (mis. private browsing quota)
        }
        return next;
      });
    },
    [storageKey]
  );

  const resetValue = useCallback(() => {
    try {
      localStorage.removeItem(storageKey);
    } catch {
      // Abaikan
    }
    setState(initialValue);
  }, [storageKey, initialValue]);

  return [state, setValue, resetValue];
}
