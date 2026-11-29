import { useEffect, useRef, useState } from "react";

/** State persisted to localStorage; reads after hydration to avoid SSR mismatches. */
export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  const loaded = useRef(false);
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) setValue(JSON.parse(raw) as T);
    } catch {
      /* ignore corrupt storage */
    }
    loaded.current = true;
  }, [key]);
  useEffect(() => {
    if (loaded.current) window.localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  return [value, setValue] as const;
}
