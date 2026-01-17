"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { House, ArrowLeft, MagnifyingGlass } from "@phosphor-icons/react"
import { Logo } from "@/components/logo"

export default function NotFound() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div className="relative min-h-screen bg-background overflow-hidden flex items-center justify-center">
      {/* Background effects */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-background to-background pointer-events-none" />
      <div className="absolute -top-32 -left-32 h-64 w-64 rounded-full bg-primary/10 blur-3xl animate-pulse-glow" />
      <div className="absolute -bottom-32 -right-32 h-64 w-64 rounded-full bg-primary/10 blur-3xl animate-pulse-glow" />

      <div
        className={`relative text-center px-6 transition-all duration-1000 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
      >
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <Logo className="h-16 w-16 opacity-50" />
        </div>

        {/* 404 */}
        <div className="relative mb-6">
          <span className="text-[10rem] md:text-[14rem] font-bold leading-none text-primary/10 select-none">
            404
          </span>
          <div className="absolute inset-0 flex items-center justify-center">
            <MagnifyingGlass className="h-20 w-20 text-primary/40" weight="duotone" />
          </div>
        </div>

        {/* Message */}
        <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
          Page not found
        </h1>
        <p className="text-muted-foreground max-w-md mx-auto mb-10">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Let&apos;s get you back on track.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all duration-300 hover:bg-primary/90 hover:scale-105"
          >
            <House className="h-4 w-4" weight="bold" />
            Back to Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="flex items-center gap-2 rounded-lg bg-secondary/50 px-6 py-3 text-sm font-medium text-foreground transition-all duration-300 hover:bg-primary/20 hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" weight="bold" />
            Go Back
          </button>
        </div>
      </div>
    </div>
  )
}
