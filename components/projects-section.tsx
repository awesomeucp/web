"use client"

import { useEffect, useState } from "react"
import { Stethoscope, Storefront } from "@phosphor-icons/react"
import { ProjectCard } from "./project-card"

const projects = [
  {
    title: "UCP Doctor",
    description:
      "Diagnostic tool to validate and troubleshoot your UCP implementations. Ensure your integrations are working correctly with comprehensive health checks.",
    url: "doctor.awesomeucp.com",
    githubUrl: "https://github.com/awesomeucp/ucp-doctor",
    icon: <Stethoscope className="h-6 w-6" weight="duotone" />,
    cta: "Run Diagnostics",
  },
  {
    title: "UCP Merchants",
    description:
      "Explore a curated directory of merchants with UCP-enabled storefronts. Discover businesses leveraging the power of unified commerce.",
    url: "merchants.awesomeucp.com",
    githubUrl: "https://github.com/awesomeucp/merchants",
    icon: <Storefront className="h-6 w-6" weight="duotone" />,
    cta: "Browse Merchants",
  },
]

export function ProjectsSection() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section id="projects">
      <div
        className={`mb-10 flex items-center gap-4 transition-all duration-700 delay-700 ${mounted ? "opacity-100" : "opacity-0"}`}
      >
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-transparent" />
        <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          Projects
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
        </span>
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      <div
        className={`grid gap-6 md:grid-cols-2 transition-all duration-700 delay-900 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        {projects.map((project, index) => (
          <ProjectCard
            key={project.title}
            title={project.title}
            description={project.description}
            url={project.url}
            githubUrl={project.githubUrl}
            icon={project.icon}
            index={index}
            cta={project.cta}
          />
        ))}
      </div>
    </section>
  )
}
