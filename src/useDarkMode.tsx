import { useEffect, useSyncExternalStore } from 'react';

const STORAGE_KEY = 'theme';
const CHANGE_EVENT = 'themechange';
const DARK_QUERY = '(prefers-color-scheme: dark)';

function getStoredPreference(): 'dark' | 'light' | null {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored === 'dark' || stored === 'light' ? stored : null;
}

function setStoredPreference(theme: 'dark' | 'light' | null) {
  if (theme) {
    localStorage.setItem(STORAGE_KEY, theme);
  } else {
    localStorage.removeItem(STORAGE_KEY);
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

// Stored choice wins; otherwise follow the system setting.
function getSnapshot(): boolean {
  const stored = getStoredPreference();
  if (stored) return stored === 'dark';
  return window.matchMedia(DARK_QUERY).matches;
}

// Rendered on the server and during hydration; the client value follows right after.
function getServerSnapshot(): boolean {
  return false;
}

function subscribe(onChange: () => void) {
  const mediaQuery = window.matchMedia(DARK_QUERY);
  mediaQuery.addEventListener('change', onChange);
  window.addEventListener('storage', onChange); // changes from other tabs
  window.addEventListener(CHANGE_EVENT, onChange); // changes from this tab
  return () => {
    mediaQuery.removeEventListener('change', onChange);
    window.removeEventListener('storage', onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function useDarkMode() {
  const isDarkMode = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setStoredPreference(isDarkMode ? 'light' : 'dark');
  };

  const resetToSystem = () => {
    setStoredPreference(null);
  };

  return { isDarkMode, toggleDarkMode, resetToSystem };
}

export default useDarkMode;
