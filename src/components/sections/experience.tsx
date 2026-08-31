'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { EXPERIENCES } from '@/lib/data';
import { Building2, Calendar, MapPin, CheckCircle2, ChevronDown, Briefcase } from 'lucide-react';
import { SectionBackground } from "@/components/backgrounds/section-background"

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

export default function ExperienceSection() {
  const [expandedId, setExpandedId] = useState<string | null>(EXPERIENCES[0].id);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="experience" className="relative overflow-hidden bg-[var(--color-bg-surface)] py-24 lg:py-32">
      <SectionBackground variant="timeline" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="EXPERIENCE"
          title="Professional Journey"
          subtitle="Building cloud solutions that matter"
        />

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#4285F4] via-[#00C9FF] to-transparent" />

          <div className="space-y-12">
            {EXPERIENCES.map((exp, index) => {
              const isExpanded = expandedId === exp.id;

              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative pl-12 md:pl-24"
                >
                  {/* Timeline Node */}
                  <div className="absolute left-[11px] md:left-[27px] top-6 w-4 h-4 rounded-full bg-[#0F1623] border-2 border-[#4285F4] shadow-[0_0_10px_#4285F4]" />

                  {/* Experience Card */}
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="bg-white dark:bg-white/5 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-2xl shadow-xl overflow-hidden transition-all duration-300"
                  >
                    {/* Card Header (Always Visible) */}
                    <div
                      className="p-6 md:p-8 cursor-pointer"
                      onClick={() => toggleExpand(exp.id)}
                    >
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                        <div>
                          <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-2">
                            {exp.role}
                          </h3>
                          <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-slate-600 dark:text-slate-400">
                            <div className="flex items-center gap-1.5">
                              <Building2 className="w-4 h-4 text-[#4285F4]" />
                              {exp.company}
                            </div>
                            <div className="flex items-center gap-1.5">
                              <MapPin className="w-4 h-4 text-[#4285F4]" />
                              {exp.location}
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col items-start md:items-end gap-2">
                          <div className="flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-400">
                            <Calendar className="w-4 h-4 text-[#4285F4]" />
                            {exp.startDate} - {exp.endDate}
                          </div>
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#4285F4]/10 text-[#4285F4] dark:bg-[#4285F4]/20">
                            <Briefcase className="w-3 h-3" />
                            {exp.type}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Expandable Content */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="px-6 pb-6 md:px-8 md:pb-8 pt-0 border-t border-slate-100 dark:border-white/5">
                            <p className="mt-6 text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                              {exp.description}
                            </p>

                            <div className="mb-6 space-y-3">
                              {exp.achievements.map((achievement, i) => (
                                <div key={i} className="flex items-start gap-3">
                                  <CheckCircle2 className="w-5 h-5 text-[#4285F4] shrink-0 mt-0.5" />
                                  <span className="text-slate-700 dark:text-slate-300">
                                    {achievement}
                                  </span>
                                </div>
                              ))}
                            </div>

                            <div className="flex flex-wrap gap-2 pt-4">
                              {exp.technologies.map((tech) => (
                                <span
                                  key={tech}
                                  className="px-3 py-1 text-xs font-medium rounded-md bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Toggle Button */}
                    <button
                      onClick={() => toggleExpand(exp.id)}
                      className="w-full py-3 bg-slate-50 dark:bg-white/5 border-t border-slate-100 dark:border-white/5 flex items-center justify-center gap-2 text-sm font-medium text-slate-500 hover:text-[#4285F4] dark:text-slate-400 dark:hover:text-[#4285F4] transition-colors"
                    >
                      {isExpanded ? 'Show Less' : 'Show More'}
                      <motion.div
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </motion.div>
                    </button>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
