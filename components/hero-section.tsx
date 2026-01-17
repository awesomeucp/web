"use client"

import { useEffect, useState } from "react"

export function HeroSection() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section id="about" className="relative mb-16 md:mb-20 pt-8 md:pt-12">
      <div className="absolute -top-32 -left-32 h-64 w-64 rounded-full bg-primary/10 blur-3xl animate-pulse-glow" />
      <div
        className="absolute -top-16 right-0 h-48 w-48 rounded-full bg-primary/5 blur-2xl animate-pulse-glow"
        style={{ animationDelay: "1s" }}
      />

      <div
        className={`relative transition-all duration-1000 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
      >
        <div
          className={`inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 mb-6 ring-1 ring-primary/20 transition-all duration-700 delay-200 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          <span className="text-xs font-medium text-primary">Unified Commerce Protocol</span>
        </div>

        <h1
          className={`text-4xl font-bold tracking-tight leading-tight text-foreground sm:text-5xl md:text-6xl transition-all duration-700 delay-300 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          <span className="block">Discover the</span>
          <span className="block bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient">
            UCP Ecosystem
          </span>
        </h1>

        <p
          className={`mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground transition-all duration-700 delay-500 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          Your central hub for discovering and accessing tools built for the Unified Commerce Protocol. Explore
          diagnostic tools, merchant directories, and more.
        </p>
      </div>
    </section>
  )
}
