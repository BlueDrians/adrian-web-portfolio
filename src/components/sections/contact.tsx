"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Mail, MessageCircle, MapPin, Copy, CheckCircle2, Send, Loader2 } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { PERSONAL_INFO, SOCIAL_LINKS } from "@/lib/data";
import { SectionBackground } from "@/components/backgrounds/section-background"

const LINKEDIN_URL = SOCIAL_LINKS.find((s) => s.platform === "LinkedIn")?.url ?? "#";
const GITHUB_URL = SOCIAL_LINKS.find((s) => s.platform === "GitHub")?.url ?? "#";

const SectionHeader = ({ badge, title, subtitle }: { badge: string; title: string; subtitle: string }) => (
  <div className="mb-16 text-center">
    <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-[#4285F4] bg-[#4285F4]/10 rounded-full">
      {badge}
    </span>
    <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl dark:text-[#E8ECEF] text-[#0F172A]">
      {title}
    </h2>
    <p className="max-w-2xl mx-auto text-lg dark:text-[#94A3B8] text-[#475569]">
      {subtitle}
    </p>
  </div>
);

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 lg:py-32 relative overflow-hidden bg-[var(--color-bg-deep)]">
      <SectionBackground variant="contact" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="CONTACT"
          title="Let's get in touch"
          subtitle="Open to cloud architecture projects, consulting, and speaking other opportunities"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8">
          {/* Left: Contact Info */}
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center justify-between p-4 dark:bg-white/5 bg-black/5 backdrop-blur-xl border dark:border-white/10 border-black/10 rounded-2xl shadow-sm"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-[#4285F4]/10 rounded-lg">
                  <Mail className="w-6 h-6 text-[#4285F4]" />
                </div>
                <div>
                  <p className="text-sm dark:text-[#94A3B8] text-[#475569]">Email</p>
                  <p className="font-medium dark:text-[#E8ECEF] text-[#0F172A]">{PERSONAL_INFO.email}</p>
                </div>
              </div>
              <button
                onClick={handleCopyEmail}
                className="p-2 transition-colors rounded-lg hover:bg-black/5 dark:hover:bg-white/10 dark:text-[#94A3B8] text-[#475569]"
                title="Copy email address"
              >
                {copied ? <CheckCircle2 className="w-5 h-5 text-[#34A853]" /> : <Copy className="w-5 h-5" />}
              </button>
            </motion.div>

            <motion.a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex items-center justify-between p-4 dark:bg-white/5 bg-black/5 backdrop-blur-xl border dark:border-white/10 border-black/10 rounded-2xl shadow-sm hover:border-[#0A66C2]/50 transition-colors group"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-[#0A66C2]/10 rounded-lg">
                  <LinkedinIcon className="w-6 h-6 text-[#0A66C2]" />
                </div>
                <div>
                  <p className="text-sm dark:text-[#94A3B8] text-[#475569]">LinkedIn</p>
                  <p className="font-medium dark:text-[#E8ECEF] text-[#0F172A]">Adrian Maulana Yusup</p>
                </div>
              </div>
            </motion.a>

            <motion.a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex items-center justify-between p-4 dark:bg-white/5 bg-black/5 backdrop-blur-xl border dark:border-white/10 border-black/10 rounded-2xl shadow-sm hover:border-black/30 dark:hover:border-white/30 transition-colors group"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 dark:bg-white/10 bg-black/10 rounded-lg">
                  <GithubIcon className="w-6 h-6 dark:text-[#E8ECEF] text-[#0F172A]" />
                </div>
                <div>
                  <p className="text-sm dark:text-[#94A3B8] text-[#475569]">GitHub</p>
                  <p className="font-medium dark:text-[#E8ECEF] text-[#0F172A]">BlueDrians</p>
                </div>
              </div>
            </motion.a>

            <motion.a
              href="https://wa.me/6285282621938" 
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex items-center justify-between p-4 dark:bg-white/5 bg-black/5 backdrop-blur-xl border dark:border-white/10 border-black/10 rounded-2xl shadow-sm hover:border-[#25D366]/50 transition-colors group"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-[#25D366]/10 rounded-lg">
                  <MessageCircle className="w-6 h-6 text-[#25D366]" />
                </div>
                <div>
                  <p className="text-sm dark:text-[#94A3B8] text-[#475569]">WhatsApp</p>
                  <p className="font-medium dark:text-[#E8ECEF] text-[#0F172A]">Chat on WhatsApp</p>
                </div>
              </div>
            </motion.a>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex items-center justify-between p-4 dark:bg-white/5 bg-black/5 backdrop-blur-xl border dark:border-white/10 border-black/10 rounded-2xl shadow-sm"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-[#EA4335]/10 rounded-lg">
                  <MapPin className="w-6 h-6 text-[#EA4335]" />
                </div>
                <div>
                  <p className="text-sm dark:text-[#94A3B8] text-[#475569]">Location</p>
                  <p className="font-medium dark:text-[#E8ECEF] text-[#0F172A]">{PERSONAL_INFO.location}</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-8 dark:bg-white/5 bg-white backdrop-blur-xl border dark:border-white/10 border-black/10 rounded-2xl shadow-xl"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block mb-2 text-sm font-medium dark:text-[#E8ECEF] text-[#0F172A]">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleFormChange}
                    required
                    className="w-full px-4 py-3 bg-transparent border dark:border-white/10 border-black/10 rounded-lg focus:ring-2 focus:ring-[#4285F4] focus:border-transparent outline-none transition-all dark:text-white text-black"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block mb-2 text-sm font-medium dark:text-[#E8ECEF] text-[#0F172A]">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleFormChange}
                    required
                    className="w-full px-4 py-3 bg-transparent border dark:border-white/10 border-black/10 rounded-lg focus:ring-2 focus:ring-[#4285F4] focus:border-transparent outline-none transition-all dark:text-white text-black"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="block mb-2 text-sm font-medium dark:text-[#E8ECEF] text-[#0F172A]">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleFormChange}
                  required
                  className="w-full px-4 py-3 bg-transparent border dark:border-white/10 border-black/10 rounded-lg focus:ring-2 focus:ring-[#4285F4] focus:border-transparent outline-none transition-all dark:text-white text-black"
                  placeholder="How can I help you?"
                />
              </div>
              <div>
                <label htmlFor="message" className="block mb-2 text-sm font-medium dark:text-[#E8ECEF] text-[#0F172A]">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleFormChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 bg-transparent border dark:border-white/10 border-black/10 rounded-lg focus:ring-2 focus:ring-[#4285F4] focus:border-transparent outline-none transition-all resize-none dark:text-white text-black"
                  placeholder="Your message here..."
                ></textarea>
              </div>

              {isSuccess && (
                <div className="p-4 text-sm text-[#34A853] bg-[#34A853]/10 border border-[#34A853]/20 rounded-lg flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5" />
                  Message sent successfully! I'll get back to you soon.
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center px-6 py-3 text-white font-medium bg-[#4285F4] hover:bg-[#3367D6] transition-colors rounded-lg disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5 mr-2" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
