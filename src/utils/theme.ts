export type ThemeMode = 'light' | 'dark';

const THEME_STORAGE_KEY = 'harrisons-p3-v1:theme';

/**
 * Tints the phone or tablet browser's toolbar to match the page background.
 */
export function syncThemeColor(root: HTMLElement = document.documentElement): void {
  const meta = document.querySelector('meta[name="theme-color"]');
  const surface = getComputedStyle(root).getPropertyValue('--page-bg').trim();
  if (meta && surface) {
    meta.setAttribute('content', surface);
  }
}

export function getInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // ignore storage errors
  }
  return 'light';
}

export function applyTheme(theme: ThemeMode): void {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // ignore storage errors
  }
  syncThemeColor(document.documentElement);
}
