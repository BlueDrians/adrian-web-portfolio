'use client';

import { useState } from 'react';
import type React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SKILL_CATEGORIES } from '@/lib/data';
import { Cloud, Server, Code2, BrainCircuit, Database } from 'lucide-react';
import { SectionBackground } from "@/components/backgrounds/section-background"

const ICONS: Record<string, React.ElementType> = {
  Cloud,
  Server,
  Code2,
  BrainCircuit,
  Database,
};

function SectionHeader({ badge, title, subtitle }: { badge: string; title: string; subtitle: string }) {
  return (
    <div className="flex flex-col items-center text-center mb-16">
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-[#4285F4] font-mono text-sm font-semibold tracking-wider uppercase mb-4"
      >
        {badge}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4"
      >
        {title}
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto"
      >
        {subtitle}
      </motion.p>
    </div>
  );
}

export default function SkillsSection() {
  const [activeTab, setActiveTab] = useState(SKILL_CATEGORIES[0].id);

  const activeCategory = SKILL_CATEGORIES.find((c) => c.id === activeTab);

  return (
    <section id="skills" className="relative overflow-hidden bg-[var(--color-bg-deep)] py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionBackground variant="grid" />
        <SectionHeader
          badge="SKILLS"
          title="Technical Expertise"
          subtitle="Technologies I work with daily"
        />

        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = ICONS[category.icon] || Code2;
            const isActive = activeTab === category.id;

            return (
              <button
                key={category.id}
                onClick={() => setActiveTab(category.id)}
                className={`relative px-4 py-2 md:px-6 md:py-3 rounded-full text-sm md:text-base font-medium transition-colors flex items-center gap-2 ${
                  isActive
                    ? 'text-[#4285F4] dark:text-[#4285F4]'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                {category.label}
                {isActive && (
                  <motion.div
                    layoutId="activeTabIndicator"
                    className="absolute inset-0 bg-[#4285F4]/10 dark:bg-[#4285F4]/20 rounded-full"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
            >
              {activeCategory?.skills.map((skill, index) => {
                const isExpert = skill.level === 'expert';
                const isAdvanced = skill.level === 'advanced';
                const isIntermediate = skill.level === 'intermediate';

                return (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    whileHover={{ y: -4, scale: 1.01 }}
                    className="bg-white/5 dark:bg-white/5 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-2xl p-6 shadow-xl flex items-center justify-between group hover:border-[#4285F4]/50 dark:hover:border-[#4285F4]/50 transition-colors"
                  >
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {skill.name}
                    </span>
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-2 h-2 rounded-full ${
                          isExpert
                            ? 'bg-[#4285F4] shadow-[0_0_8px_#4285F4]'
                            : isAdvanced
                            ? 'bg-[#34A853]'
                            : 'bg-[#FBBC05]'
                        }`}
                      />
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
