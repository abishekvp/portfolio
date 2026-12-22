/**
 * Light / dark mode for the portfolio.
 *
 * The chosen mode is stored under `mode` and applied as `data-mode` on <html>
 * before paint (see the inline script in index.html) so there is no flash of
 * the wrong theme. `system` follows the OS preference until the visitor picks.
 */
export const MODES = ['light', 'dark'];

const STORAGE_KEY = 'mode';

export function getStoredMode() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === 'light' || stored === 'dark' ? stored : null;
  } catch {
    return null;
  }
}

export function getSystemMode() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function getCurrentMode() {
  const attr = document.documentElement.getAttribute('data-mode');
  if (attr === 'light' || attr === 'dark') return attr;
  return getStoredMode() || getSystemMode();
}

export function applyMode(mode, { persist = true } = {}) {
  const next = mode === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-mode', next);
  if (persist) {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage can be unavailable; the mode still applies for this visit */
    }
  }
  return next;
}

export function toggleMode() {
  return applyMode(getCurrentMode() === 'dark' ? 'light' : 'dark');
}
