"use client"

import * as React from "react"
import { motion } from "motion/react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface SectionHeaderProps {
  badge: string
  title: string
  subtitle: string
  centered?: boolean
  className?: string
}

export function SectionHeader({ badge, title, subtitle, centered = false, className }: SectionHeaderProps) {
  const words = title.split(" ")
  const lastWord = words.pop()
  const restOfTitle = words.join(" ")

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className={cn("flex flex-col gap-4", centered ? "items-center text-center" : "items-start text-left", className)}
    >
      <div className="rounded-full bg-gradient-to-r from-[#4285F4]/20 to-[#00C9FF]/20 p-[1px]">
        <Badge variant="outline" className="border-none bg-background/50 backdrop-blur-md px-3 py-1 text-sm text-[#00C9FF]">
          {badge}
        </Badge>
      </div>
      <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-primary">
        {restOfTitle} <span className="bg-gradient-to-r from-[#4285F4] via-[#00C9FF] to-[#6C63FF] bg-clip-text text-transparent">{lastWord}</span>
      </h2>
      <p className="text-lg text-secondary max-w-2xl">
        {subtitle}
      </p>
    </motion.div>
  )
}
