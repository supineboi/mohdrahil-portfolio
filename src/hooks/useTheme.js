import { useEffect, useState } from 'react';

export const THEME_STORAGE_KEY = 'portfolio-theme';
export const PALETTE_STORAGE_KEY = 'portfolio-palette';
export const COLOR_PALETTES = [
  { id: 'neon-tide', label: 'Neon Tide', swatches: ['#78a5ff', '#b39aff', '#64d6e8'] },
  { id: 'ultraviolet', label: 'Ultraviolet', swatches: ['#dc8cff', '#9e8cff', '#78d9ff'] },
  { id: 'arctic', label: 'Arctic', swatches: ['#73d6f4', '#829cff', '#ff9cb5'] },
  { id: 'sunset', label: 'Sunset', swatches: ['#ff936b', '#bc91ff', '#ffd080'] },
  { id: 'berry', label: 'Berry', swatches: ['#ff78a8', '#c39aff', '#8fc9ff'] },
  { id: 'mono', label: 'Black & White', swatches: ['#111111', '#777777', '#ffffff'] },
];
const SYSTEM_THEME_QUERY = '(prefers-color-scheme: dark)';

export function getStoredThemePreference() {
  const preference = window.localStorage.getItem(THEME_STORAGE_KEY);
  return ['dark', 'light', 'system'].includes(preference) ? preference : 'system';
}

export function getStoredPalettePreference() {
  const preference = window.localStorage.getItem(PALETTE_STORAGE_KEY);
  return COLOR_PALETTES.some(palette => palette.id === preference) ? preference : 'neon-tide';
}

export function hasStoredAppearancePreferences() {
  const themePreference = window.localStorage.getItem(THEME_STORAGE_KEY);
  const palettePreference = window.localStorage.getItem(PALETTE_STORAGE_KEY);

  return ['dark', 'light', 'system'].includes(themePreference)
    && COLOR_PALETTES.some(palette => palette.id === palettePreference);
}

export function getSystemTheme() {
  return window.matchMedia(SYSTEM_THEME_QUERY).matches ? 'dark' : 'light';
}

export function useTheme() {
  const [themePreference, setThemePreference] = useState(getStoredThemePreference);
  const [palettePreference, setPalettePreference] = useState(getStoredPalettePreference);
  const [systemTheme, setSystemTheme] = useState(getSystemTheme);

  useEffect(() => {
    const mediaQuery = window.matchMedia(SYSTEM_THEME_QUERY);
    const updateSystemTheme = event => setSystemTheme(event.matches ? 'dark' : 'light');
    mediaQuery.addEventListener('change', updateSystemTheme);
    return () => mediaQuery.removeEventListener('change', updateSystemTheme);
  }, []);

  const theme = themePreference === 'system' ? systemTheme : themePreference;

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem(THEME_STORAGE_KEY, themePreference);
  }, [theme, themePreference]);

  useEffect(() => {
    document.documentElement.dataset.palette = palettePreference;
    window.localStorage.setItem(PALETTE_STORAGE_KEY, palettePreference);
  }, [palettePreference]);

  return {
    theme,
    themePreference,
    setThemePreference,
    palettePreference,
    setPalettePreference,
  };
}
