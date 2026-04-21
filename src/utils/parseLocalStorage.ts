interface LocalStorageOptions {
  key: string;
  defaultValue?: unknown;
}

export function parseLocalStorage<T = unknown>(
  options: LocalStorageOptions,
): T | null {
  const { key, defaultValue = null } = options;
  if (typeof window === "undefined") return defaultValue as T | null;
  try {
    const item = window.localStorage.getItem(key);
    return item ? (JSON.parse(item) as T) : (defaultValue as T | null);
  } catch (error) {
    console.warn(`Error parsing localStorage key "${key}":`, error);
    return defaultValue as T | null;
  }
}
