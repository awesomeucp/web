"use client";

import { useEffect, useState } from "react";
import { GithubLogo, List, X } from "@phosphor-icons/react";
import Link from "next/link";
import { ThemeSwitcher } from "./theme/ThemeSwitcher";
import { Logo } from "./logo";

export function SiteHeader() {
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 transition-transform duration-300 hover:scale-105"
        >
          <Logo className="h-9 w-9" />
          <span className="text-lg font-semibold tracking-tight text-foreground">
            AwesomeUCP
          </span>
        </Link>

        {/* Spacer */}
        <div className="flex-1" />

        {/* GitHub Dropdown, Theme Switcher & Mobile Menu */}
        <div className="flex items-center gap-3">
          {/* Theme Switcher - Desktop */}
          <div className="hidden md:block">
            <ThemeSwitcher />
          </div>

          {/* GitHub Link */}
          <a
            href="https://github.com/awesomeucp"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 rounded-lg bg-secondary/50 px-4 py-2 text-sm font-medium text-foreground transition-all duration-300 hover:bg-primary/20 hover:text-primary"
          >
            <GithubLogo className="h-4 w-4" weight="fill" />
            <span>GitHub</span>
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/50 text-foreground transition-colors duration-300 hover:bg-primary/20 hover:text-primary md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" weight="bold" />
            ) : (
              <List className="h-5 w-5" weight="bold" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-border/50 bg-background/95 backdrop-blur-xl md:hidden">
          <nav className="mx-auto max-w-6xl space-y-1 px-6 py-4">
            {/* Theme Switcher - Mobile */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-border/50 mb-2">
              <span className="text-sm text-muted-foreground">Theme</span>
              <ThemeSwitcher />
            </div>
            <a
              href="https://github.com/awesomeucp"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg px-4 py-3 text-sm text-muted-foreground transition-colors duration-200 hover:bg-primary/10 hover:text-primary"
            >
              <GithubLogo className="h-4 w-4" weight="fill" />
              GitHub
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
