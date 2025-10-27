'use client'

import { useThemeStore } from '../../store/themeStore';

export default function ThemeToggle() {
  const theme = useThemeStore((s) => s.theme);
  const toggle = useThemeStore((s) => s.toggle);

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      className="btn flex items-center gap-2 h-9"
    >
      <span className="text-sm font-medium">
        {theme === 'light' ? 'Light' : 'Dark'}
      </span>
    </button>
  );
}
