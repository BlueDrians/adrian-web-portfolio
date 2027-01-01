import dynamic from 'next/dynamic';
import { DuelStage } from '@/components/duel-stage';
import HeroSection from '@/components/sections/hero';
import type { Lang } from '@/lib/i18n/langs';

// Lazy load below-fold sections for performance
const AboutSection = dynamic(() => import('@/components/sections/about'));
const SkillsSection = dynamic(() => import('@/components/sections/skills'));
const ExperienceSection = dynamic(() => import('@/components/sections/experience'));
const ProjectsSection = dynamic(() => import('@/components/sections/projects'));
const CertificationsSection = dynamic(() => import('@/components/sections/certifications'));
const GitHubSection = dynamic(() => import('@/components/sections/github'));
const ContactSection = dynamic(() => import('@/components/sections/contact'));
const FooterSection = dynamic(() => import('@/components/sections/footer'));
const AskPanel = dynamic(() => import('@/components/ask-panel'));

// Each gap leaves the screen to the robot fight. Its number is the moment of
// the fight shown when the gap is centered.
export default function HomePage({ lang }: { lang: Lang }) {
  return (
    <main className="relative">
      <DuelStage>
        <HeroSection lang={lang} background={null} />
        <div className="duel-gap" data-duel="0.2" />
        <ProjectsSection lang={lang} />
        <div className="duel-gap duel-gap-long" data-duel="0.39" />
        <ExperienceSection lang={lang} />
        <div className="duel-gap" data-duel="0.53" />
        <CertificationsSection lang={lang} />
        <AboutSection lang={lang} />
        <div className="duel-gap" data-duel="0.7" />
        <SkillsSection lang={lang} />
        <GitHubSection lang={lang} />
        <div className="duel-gap duel-gap-long" data-duel="0.89" />
        <ContactSection lang={lang} />
        <FooterSection lang={lang} />
        <AskPanel />
      </DuelStage>
    </main>
  );
}
