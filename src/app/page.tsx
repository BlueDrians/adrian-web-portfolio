import dynamic from 'next/dynamic';
import HeroSection from '@/components/sections/hero';

// Lazy load below-fold sections for performance
const AboutSection = dynamic(() => import('@/components/sections/about'));
const SkillsSection = dynamic(() => import('@/components/sections/skills'));
const ExperienceSection = dynamic(() => import('@/components/sections/experience'));
const ProjectsSection = dynamic(() => import('@/components/sections/projects'));
const CertificationsSection = dynamic(() => import('@/components/sections/certifications'));
const BlogSection = dynamic(() => import('@/components/sections/blog'));
const GitHubSection = dynamic(() => import('@/components/sections/github'));
const ContactSection = dynamic(() => import('@/components/sections/contact'));
const FooterSection = dynamic(() => import('@/components/sections/footer'));
const AIAssistant = dynamic(() => import('@/components/ai-assistant'));

export default function Home() {
  return (
    <main className="relative">
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
      <CertificationsSection />
      <BlogSection />
      <GitHubSection />
      <ContactSection />
      <FooterSection />
      <AIAssistant />
    </main>
  );
}
