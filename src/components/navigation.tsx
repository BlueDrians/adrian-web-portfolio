"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { useSite } from "@/components/site-provider";
import { LANGUAGES, pathOf } from "@/lib/i18n/langs";

const SECTIONS = ["projects", "experience", "certifications", "about", "skills", "github", "contact"] as const;

export default function Navigation() {
  const { lang, t } = useSite();
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState("");

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    // The page can open already scrolled, after a reload or from a #link
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  React.useEffect(() => {
    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observerOptions = {
      rootMargin: "-100px 0px -40% 0px",
      threshold: 0.1,
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    SECTIONS.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  // Plain links, because each language is a page of its own. They keep the
  // visitor at the section they are reading.
  const languages = (
    <ul aria-label={t.languages} className="flex items-center">
      {LANGUAGES.map((item) => (
        <li key={item.lang}>
          <a
            href={item.path + (isScrolled && activeSection ? `#${activeSection}` : "")}
            lang={item.lang}
            hrefLang={item.lang}
            aria-label={item.name}
            aria-current={item.lang === lang ? "true" : undefined}
            className={`flex h-11 min-w-10 items-center justify-center px-1.5 font-display text-sm text-ink decoration-[3px] underline-offset-[6px] ${
              item.lang === lang ? "font-bold underline decoration-route" : "hover:underline hover:decoration-1"
            }`}
          >
            {item.short}
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        isScrolled || mobileMenuOpen
          ? "border-b border-line/40 bg-paper"
          : "border-b border-transparent! bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1200px] px-[clamp(1.25rem,5vw,4rem)] xl:px-0">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Name */}
          <Link href={pathOf(lang)} className="flex h-11 items-center font-display text-lg font-bold text-ink">
            {t.person.firstName}
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {SECTIONS.map((id) => {
              const isActive = activeSection === id;
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  className={`relative px-2.5 py-3 font-display text-sm transition-colors ${
                    isActive
                      ? "text-ink"
                      : "text-ink hover:underline hover:underline-offset-4"
                  }`}
                >
                  {t.nav[id]}
                  {isActive && (
                    <motion.div
                      layoutId="activeSection"
                      className="absolute bottom-0 left-0 right-0 h-[3px] bg-route"
                      initial={false}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-2">
            {languages}
            <ThemeToggle />
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            {languages}
            <ThemeToggle />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="-me-2.5 flex h-11 w-11 items-center justify-center text-ink"
              aria-label={mobileMenuOpen ? t.closeMenu : t.openMenu}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="overflow-hidden border-t border-line/40 bg-paper lg:hidden"
          >
            <div className="px-[clamp(1.25rem,5vw,4rem)] pb-6 pt-2">
              {SECTIONS.map((id) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-3 font-display text-base text-ink"
                >
                  {t.nav[id]}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
