'use client';

import { useTheme } from './ThemeProvider';
import { Sun, Moon, Monitor } from '@phosphor-icons/react';

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  const cycleTheme = () => {
    if (theme === 'dark') {
      setTheme('light');
    } else if (theme === 'light') {
      setTheme('system');
    } else {
      setTheme('dark');
    }
  };

  const getIcon = () => {
    switch (theme) {
      case 'light':
        return <Sun className="h-4 w-4" weight="bold" />;
      case 'dark':
        return <Moon className="h-4 w-4" weight="bold" />;
      default:
        return <Monitor className="h-4 w-4" weight="bold" />;
    }
  };

  return (
    <button
      onClick={cycleTheme}
      className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary/50 text-foreground transition-all duration-300 hover:bg-primary/20 hover:text-primary"
      title={`Theme: ${theme}`}
      aria-label={`Switch theme (current: ${theme})`}
    >
      {getIcon()}
    </button>
  );
}
