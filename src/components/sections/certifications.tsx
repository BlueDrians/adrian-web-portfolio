'use client';

import { motion } from 'motion/react';
import { CERTIFICATIONS } from '@/lib/data';
import { ExternalLink, Award } from 'lucide-react';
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

export default function CertificationsSection() {
  return (
    <section id="certifications" className="relative overflow-hidden bg-[var(--color-bg-deep)] py-24 lg:py-32">
      <SectionBackground variant="dots" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="CERTIFICATIONS"
          title="All Certifications"
          subtitle="Just some certifications/achievements I've collected along the way"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex justify-center mb-12"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 shadow-lg">
            <div className="p-2 bg-[#4285F4]/10 rounded-full">
              <Award className="w-5 h-5 text-[#4285F4]" />
            </div>
            <span className="text-lg font-bold text-slate-900 dark:text-white">
              {CERTIFICATIONS.length} Certifications
            </span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {CERTIFICATIONS.map((cert, index) => {
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className="group relative bg-white dark:bg-[#0F1623] backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-2xl p-6 shadow-xl flex flex-col transition-all duration-300"
                style={{
                  borderTopWidth: '4px',
                  borderTopColor: cert.badgeColor,
                  // We'll use a pseudo-element or shadow for hover glow via custom styling or inline style
                }}
              >
                {/* Custom Hover Glow - injected via style hack or tailwind arbitrary values */}
                <div 
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{ boxShadow: `0 10px 30px -10px ${cert.badgeColor}40` }}
                />

                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    {/* Google G icon placeholder */}
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 dark:bg-white/5">
                      <span className="font-bold text-lg" style={{ color: cert.badgeColor }}>G</span>
                    </div>
                    <span className="font-semibold text-slate-700 dark:text-slate-300 text-sm tracking-tight">
                      Google Cloud
                    </span>
                  </div>
                  <span
                    className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-md bg-slate-100 dark:bg-white/5"
                    style={{ color: cert.badgeColor }}
                  >
                    {cert.level}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 line-clamp-2 min-h-[56px]">
                  {cert.name}
                </h3>
                
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 flex-grow line-clamp-3">
                  {cert.description}
                </p>

                <div className="mt-auto pt-4 border-t border-slate-100 dark:border-white/5 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-xs text-slate-500 dark:text-slate-500 mb-1">Credential ID</span>
                      <span className="font-mono text-xs text-slate-700 dark:text-slate-300 truncate max-w-[120px]">
                        {cert.credentialId}
                      </span>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-xs text-slate-500 dark:text-slate-500 mb-1">Issued</span>
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                        {cert.issueDate}
                      </span>
                    </div>
                  </div>

                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-slate-50 hover:bg-slate-100 dark:bg-white/5 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300 text-sm font-semibold transition-colors"
                  >
                    Verify Credential
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
