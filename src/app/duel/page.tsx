import type { Metadata } from "next"
import dynamic from "next/dynamic"
import { DuelStage } from "@/components/duel-stage"
import HeroSection from "@/components/sections/hero"

const ProjectsSection = dynamic(() => import("@/components/sections/projects"))
const ExperienceSection = dynamic(() => import("@/components/sections/experience"))
const CertificationsSection = dynamic(() => import("@/components/sections/certifications"))
const AboutSection = dynamic(() => import("@/components/sections/about"))
const SkillsSection = dynamic(() => import("@/components/sections/skills"))
const GitHubSection = dynamic(() => import("@/components/sections/github"))
const ContactSection = dynamic(() => import("@/components/sections/contact"))
const FooterSection = dynamic(() => import("@/components/sections/footer"))

export const metadata: Metadata = { robots: { index: false } }

// A trial of the whole page with the robot fight behind it. Each gap leaves the
// screen to the fight; its number is the moment shown when it is centered.
export default function DuelTrial() {
  return (
    <main className="relative">
      <DuelStage>
        <HeroSection background={null} />
        <div className="duel-gap" data-duel="0.2" />
        <ProjectsSection />
        <div className="duel-gap duel-gap-long" data-duel="0.39" />
        <ExperienceSection />
        <div className="duel-gap" data-duel="0.53" />
        <CertificationsSection />
        <AboutSection deep />
        <div className="duel-gap" data-duel="0.7" />
        <SkillsSection />
        <GitHubSection />
        <div className="duel-gap duel-gap-long" data-duel="0.89" />
        <ContactSection />
        <FooterSection />
      </DuelStage>
    </main>
  )
}
