"use client"

import type React from "react"
import { useEffect, useRef } from "react"

interface AnimatedIconProps {
  children: React.ReactNode
  className?: string
}

export function AnimatedIcon({ children, className = "" }: AnimatedIconProps) {
  const iconRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const icon = iconRef.current
    if (!icon) return

    const handleMouseEnter = () => {
      icon.style.transform = "scale(1.1) rotate(5deg)"
    }

    const handleMouseLeave = () => {
      icon.style.transform = "scale(1) rotate(0deg)"
    }

    icon.addEventListener("mouseenter", handleMouseEnter)
    icon.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      icon.removeEventListener("mouseenter", handleMouseEnter)
      icon.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [])

  return (
    <div ref={iconRef} className={`transition-transform duration-300 ease-out ${className}`}>
      {children}
    </div>
  )
}
