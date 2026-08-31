"use client";

import type React from "react";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { PERSONAL_INFO, SOCIAL_LINKS, NAV_ITEMS } from "@/lib/data";

const SOCIAL_ICONS: Record<string, React.ElementType> = { Github: GithubIcon, Linkedin: LinkedinIcon, Mail };


export default function FooterSection() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t dark:border-white/10 border-black/10 dark:bg-[#0F1623] bg-[#F8FAFC]">
      {/* Subtle top gradient */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#4285F4] to-transparent opacity-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8 mb-12">
          {/* Brand/Info */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-xl font-bold dark:text-[#E8ECEF] text-[#0F172A]">
              {PERSONAL_INFO.name}
            </h3>
            <p className="text-sm dark:text-[#94A3B8] text-[#475569] max-w-xs">
              {PERSONAL_INFO.title}. Building scalable, secure, and resilient cloud architectures
            </p>
            <div className="flex space-x-4 pt-2">
              {SOCIAL_LINKS.map((link) => {
                const Icon = SOCIAL_ICONS[link.icon] ?? Mail;
                return (
                  <a
                    key={link.platform}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.platform}
                    className="p-2 rounded-full dark:text-[#94A3B8] text-[#475569] hover:text-[#4285F4] dark:hover:text-[#4285F4] transition-colors dark:bg-white/5 bg-black/5 hover:bg-black/10 dark:hover:bg-white/10"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h4 className="font-semibold dark:text-[#E8ECEF] text-[#0F172A] mb-4">Navigation</h4>
              <ul className="space-y-2">
                {NAV_ITEMS.slice(0, 4).map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="text-sm dark:text-[#94A3B8] text-[#475569] hover:text-[#4285F4] dark:hover:text-[#4285F4] transition-colors">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold dark:text-[#E8ECEF] text-[#0F172A] mb-4">More</h4>
              <ul className="space-y-2">
                {NAV_ITEMS.slice(4).map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="text-sm dark:text-[#94A3B8] text-[#475569] hover:text-[#4285F4] dark:hover:text-[#4285F4] transition-colors">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h4 className="font-semibold dark:text-[#E8ECEF] text-[#0F172A] mb-4">Contact</h4>
              <ul className="space-y-2">
                <li>
                  <a href={`mailto:${PERSONAL_INFO.email}`} className="text-sm dark:text-[#94A3B8] text-[#475569] hover:text-[#4285F4] dark:hover:text-[#4285F4] transition-colors truncate block">
                    {PERSONAL_INFO.email}
                  </a>
                </li>
                <li>
                  <span className="text-sm dark:text-[#94A3B8] text-[#475569]">
                    {PERSONAL_INFO.location}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t dark:border-white/10 border-black/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm dark:text-[#94A3B8] text-[#475569]">
            © {currentYear} {PERSONAL_INFO.name}. All rights reserved.
          </p>
          <p className="text-sm dark:text-[#94A3B8] text-[#475569] flex items-center">
            Built with Next.js &amp; <span className="mx-1 text-blue-500">Mystique ❤️</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

