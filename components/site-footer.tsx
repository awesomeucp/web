"use client";

import { useEffect, useState } from "react";
import {
  GithubLogo,
  Envelope,
  ArrowSquareOut,
  Heart,
} from "@phosphor-icons/react";
import Link from "next/link";
import { Logo } from "./logo";

const quickLinks = [
  { label: "UCP Doctor", href: "https://doctor.awesomeucp.com" },
  { label: "UCP Merchants", href: "https://merchants.awesomeucp.com" },
];

const socialLinks = [
  { label: "GitHub", href: "https://github.com/awesomeucp", icon: GithubLogo },
  { label: "Email", href: "mailto:hello@awesomeucp.com", icon: Envelope },
];

export function SiteFooter() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <footer
      id="contact"
      className={`relative mt-24 border-t border-border/50 bg-card/30 transition-all duration-1000 ${mounted ? "opacity-100" : "opacity-0"}`}
    >
      {/* Decorative gradient */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Brand Column */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-3">
              <Logo className="h-10 w-10" />
              <span className="text-xl font-semibold tracking-tight text-foreground">
                AwesomeUCP
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Your central hub for discovering and accessing tools built for the
              Unified Commerce Protocol ecosystem.
            </p>
            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/50 text-muted-foreground transition-all duration-300 hover:bg-primary/20 hover:text-primary hover:scale-110"
                >
                  <social.icon className="h-5 w-5" weight="fill" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Projects
            </h3>
            <ul className="mt-4 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2 text-sm text-muted-foreground transition-colors duration-300 hover:text-primary"
                  >
                    {link.label}
                    <ArrowSquareOut
                      className="h-3 w-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      weight="bold"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Get in Touch
            </h3>
            <div className="mt-4 space-y-3">
              <a
                href="mailto:hello@awesomeucp.com"
                className="flex items-center gap-2 text-sm text-muted-foreground transition-colors duration-300 hover:text-primary"
              >
                <Envelope className="h-4 w-4" weight="fill" />
                hello@awesomeucp.com
              </a>
              <a
                href="https://github.com/awesomeucp"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground transition-colors duration-300 hover:text-primary"
              >
                <GithubLogo className="h-4 w-4" weight="fill" />
                @awesomeucp
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/50 pt-8 md:flex-row">
          <p className="flex items-center gap-1 text-sm text-muted-foreground">
            Built with <Heart className="h-4 w-4 text-primary" weight="fill" />{" "}
            for the UCP community
          </p>
          <div className="flex items-center gap-1 text-xs text-muted-foreground/60">
            <span className="h-1 w-1 rounded-full bg-primary/60" />
            <span className="font-mono">awesomeucp.com</span>
            <span className="h-1 w-1 rounded-full bg-primary/60" />
          </div>
        </div>
      </div>
    </footer>
  );
}
