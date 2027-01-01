"use client"

import { createContext, useContext } from "react"
import type { Site } from "@/lib/i18n"

const SiteContext = createContext<Site | null>(null)

export function SiteProvider({ site, children }: { site: Site; children: React.ReactNode }) {
  return <SiteContext.Provider value={site}>{children}</SiteContext.Provider>
}

/** The texts and work of the current language, for client components. */
export function useSite() {
  const site = useContext(SiteContext)
  if (!site) throw new Error("useSite needs a SiteProvider")
  return site
}
