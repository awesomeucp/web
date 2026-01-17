"use client"

import type React from "react"
import { GithubLogo, ArrowSquareOut } from "@phosphor-icons/react"
import { AnimatedIcon } from "./animated-icon"

interface ProjectCardProps {
  title: string
  description: string
  url: string
  githubUrl: string
  icon: React.ReactNode
  index: number
  cta: string
}

export function ProjectCard({ title, description, url, githubUrl, icon, index, cta }: ProjectCardProps) {
  return (
    <div
      className="group relative block overflow-hidden rounded-xl border border-border bg-card p-8 transition-all duration-500 hover:border-primary/60 hover:shadow-[0_0_40px_rgba(100,140,255,0.15)]"
      style={{
        animationDelay: `${index * 150}ms`,
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-primary/10 blur-3xl transition-all duration-700 group-hover:bg-primary/20 group-hover:scale-150" />

      <div className="relative flex flex-col gap-6">
        <div className="flex items-start justify-between">
          <AnimatedIcon>
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 text-primary ring-1 ring-primary/20 transition-all duration-300 group-hover:ring-primary/40 group-hover:shadow-[0_0_20px_rgba(100,140,255,0.3)]">
              {icon}
            </div>
          </AnimatedIcon>
        </div>

        <div className="space-y-2">
          <h3 className="text-xl font-semibold tracking-tight text-card-foreground transition-colors duration-300 group-hover:text-primary">
            {title}
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
        </div>

        <div className="flex items-center gap-3 pt-2 border-t border-border/50">
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg bg-secondary/50 px-4 py-2 text-sm font-medium text-foreground transition-all duration-300 hover:bg-primary/20 hover:text-primary"
          >
            <GithubLogo className="h-4 w-4" weight="fill" />
            <span>GitHub</span>
          </a>
          <a
            href={`https://${url}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg bg-primary/20 px-4 py-2 text-sm font-medium text-primary transition-all duration-300 hover:bg-primary/30"
          >
            <ArrowSquareOut className="h-4 w-4" weight="bold" />
            <span>{cta}</span>
          </a>
        </div>
      </div>
    </div>
  )
}
