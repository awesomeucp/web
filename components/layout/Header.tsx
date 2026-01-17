'use client';

import Link from 'next/link';
import { ThemeSwitcher } from '@/components/theme/ThemeSwitcher';

export function Header() {
  return (
    <header className="py-4 border-b border-[var(--border)] bg-[var(--background)]/80 backdrop-blur-sm sticky top-0 z-50 w-full flex justify-center">
      <div className="max-w-4xl w-full px-6 md:px-8">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 hover:text-zinc-600 dark:hover:text-zinc-400 transition-colors"
          >
            AwesomeUCP
          </Link>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/anthropics/ucp"
              target="_blank"
              rel="noopener"
              className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            >
              GitHub
            </a>
            <ThemeSwitcher />
          </div>
        </div>
      </div>
    </header>
  );
}
