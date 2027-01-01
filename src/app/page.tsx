import dynamic from 'next/dynamic';
import HeroSection from '@/components/sections/hero';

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

export default function Home() {
  return (
    <main className="relative">
      <HeroSection />
      <ProjectsSection />
      <ExperienceSection />
      <CertificationsSection />
      <AboutSection />
      <SkillsSection />
      <GitHubSection />
      <ContactSection />
      <FooterSection />
      <AskPanel />
    </main>
  );
}
