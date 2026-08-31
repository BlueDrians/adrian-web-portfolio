'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import * as Dialog from '@radix-ui/react-dialog';
import { PROJECTS } from '@/lib/data';
import type { Project } from '@/types';
import { ExternalLink, X, ChevronRight, LayoutTemplate } from 'lucide-react';
import { GithubIcon } from '@/components/ui/brand-icons';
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

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative overflow-hidden bg-[var(--color-bg-deep)] py-24 lg:py-32">
      <SectionBackground variant="orbs"/>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="PROJECTS"
          title="Featured Work"
          subtitle="Cloud solutions that deliver real business value"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {PROJECTS.map((project, index) => {
            const isFeatured = index === 0;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={isFeatured ? "lg:col-span-2" : ""}
              >
                <div
                  className={`group h-full bg-white dark:bg-white/5 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:hover:shadow-[#4285F4]/20 flex flex-col ${
                    isFeatured ? "lg:flex-row" : ""
                  }`}
                  onClick={() => setSelectedProject(project)}
                >
                  {/* Image Area */}
                  <div className={`relative bg-gradient-to-br from-slate-800 to-slate-900 overflow-hidden ${isFeatured ? "lg:w-1/2" : "h-48 md:h-64"}`}>
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#4285F4]/20 via-transparent to-[#00C9FF]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                    
                    {/* Placeholder image representation with Architecture Text */}
                    <div className="absolute inset-0 flex items-center justify-center p-6 text-center z-0">
                       <LayoutTemplate className="absolute w-64 h-64 text-white/5" />
                       <p className="text-white/40 font-mono text-sm break-words relative z-10">{project.architecture}</p>
                    </div>

                    <div className="absolute top-4 left-4 z-20">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-white backdrop-blur-md border border-white/20">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  {/* Content Area */}
                  <div className={`p-6 md:p-8 flex flex-col flex-grow ${isFeatured ? "lg:w-1/2" : ""}`}>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-[#4285F4] transition-colors">
                      {project.title}
                    </h3>
                    
                    <p className="text-slate-600 dark:text-slate-400 mb-6 flex-grow">
                      {project.description}
                    </p>

                    <div className="mb-6">
                      <ul className="space-y-2">
                        {project.highlights.slice(0, isFeatured ? 4 : 2).map((highlight, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                            <ChevronRight className="w-4 h-4 text-[#00C9FF] shrink-0 mt-0.5" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                        {!isFeatured && project.highlights.length > 2 && (
                          <li className="text-sm text-slate-500 dark:text-slate-500 italic pl-6">
                            + {project.highlights.length - 2} more highlights...
                          </li>
                        )}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.techStack.slice(0, isFeatured ? undefined : 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 text-xs font-medium rounded-md bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                        >
                          {tech}
                        </span>
                      ))}
                      {!isFeatured && project.techStack.length > 4 && (
                        <span className="px-2.5 py-1 text-xs font-medium rounded-md bg-slate-50 text-slate-500 dark:bg-slate-800/50 dark:text-slate-400 border border-slate-100 dark:border-slate-800">
                          +{project.techStack.length - 4}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-3 mt-auto pt-4 border-t border-slate-100 dark:border-white/5">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-full bg-slate-100 text-slate-600 hover:bg-[#4285F4] hover:text-white dark:bg-white/10 dark:text-slate-300 dark:hover:bg-[#4285F4] transition-colors"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <GithubIcon className="w-5 h-5" />
                        </a>
                      )}
                      <button
                        className="ml-auto flex items-center gap-2 text-sm font-semibold text-[#4285F4] hover:text-[#00C9FF] transition-colors"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProject(project);
                        }}
                      >
                        View Details
                        <ExternalLink className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Project Detail Modal */}
        <Dialog.Root open={!!selectedProject} onOpenChange={(open) => !open && setSelectedProject(null)}>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 animate-in fade-in duration-200" />
            <Dialog.Content className="fixed left-[50%] top-[50%] z-50 w-full max-w-4xl translate-x-[-50%] translate-y-[-50%] p-4 focus:outline-none">
              {selectedProject && (
                <div className="bg-white dark:bg-[#0F1623] border border-slate-200 dark:border-white/10 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col animate-in zoom-in-95 duration-200">
                  <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-white/10">
                    <Dialog.Title className="text-xl font-bold text-slate-900 dark:text-white truncate pr-4">
                      {selectedProject.title}
                    </Dialog.Title>
                    <Dialog.Close className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 text-slate-500 dark:text-slate-400 transition-colors">
                      <X className="w-5 h-5" />
                    </Dialog.Close>
                  </div>
                  
                  <div className="overflow-y-auto p-6 md:p-8">
                    <div className="flex flex-col md:flex-row gap-8">
                      <div className="md:w-1/2 space-y-6">
                        <div>
                          <h4 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                            Overview
                          </h4>
                          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                            {selectedProject.longDescription}
                          </p>
                        </div>

                        <div>
                          <h4 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                            Architecture
                          </h4>
                          <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#080C14] border border-slate-200 dark:border-white/5 font-mono text-sm text-[#00C9FF] break-words">
                            {selectedProject.architecture}
                          </div>
                        </div>

                        <div>
                          <h4 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">
                            Tech Stack
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {selectedProject.techStack.map((tech) => (
                              <span
                                key={tech}
                                className="px-3 py-1 text-sm font-medium rounded-md bg-[#4285F4]/10 text-[#4285F4] dark:bg-[#4285F4]/20"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="md:w-1/2 space-y-6">
                        <div>
                          <h4 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">
                            Key Highlights
                          </h4>
                          <ul className="space-y-3 bg-slate-50 dark:bg-white/5 rounded-xl p-6 border border-slate-100 dark:border-white/5">
                            {selectedProject.highlights.map((highlight, i) => (
                              <li key={i} className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
                                <ChevronRight className="w-5 h-5 text-[#34A853] shrink-0 mt-0.5" />
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {selectedProject.githubUrl && (
                          <div className="pt-4">
                            <a
                              href={selectedProject.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-semibold hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors"
                            >
                              <GithubIcon className="w-5 h-5" />
                              View Repository
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </section>
  );
}
