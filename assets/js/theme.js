/* Light/dark theme: applied before first paint (loaded without defer) and remembered on this device. */
(() => {
  const STORAGE_KEY = 'neel-vidhi-theme';
  const root = document.documentElement;
  let saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch {}
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

  function apply(theme) {
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#1a0c0a' : '#8f1d1d');
    const button = document.getElementById('theme-toggle');
    if (!button) return;
    const dark = theme === 'dark';
    button.setAttribute('aria-pressed', String(dark));
    if (typeof CONFIG !== 'undefined') {
      const label = dark ? CONFIG.labels.themeLight : CONFIG.labels.themeDark;
      button.setAttribute('aria-label', label);
      button.title = label;
    }
  }

  apply(saved === 'dark' || saved === 'light' ? saved : prefersDark ? 'dark' : 'light');

  document.addEventListener('DOMContentLoaded', () => {
    apply(root.dataset.theme);
    document.getElementById('theme-toggle').addEventListener('click', () => {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      apply(next);
      try { localStorage.setItem(STORAGE_KEY, next); } catch {}
    });
  });
})();
