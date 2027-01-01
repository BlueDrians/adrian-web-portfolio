import type { Metadata } from "next"
import { HeroTerrain } from "@/components/hero-terrain"
import HeroSection from "@/components/sections/hero"
import ProjectsSection from "@/components/sections/projects"

export const metadata: Metadata = { robots: { index: false } }

// A trial of the hero with a real 3D model, next to the current one
export default function HeroTrial() {
  return (
    <main className="relative">
      <HeroSection lang="en" background={<HeroTerrain />} />
      <ProjectsSection lang="en" />
    </main>
  )
}
