"use client"

import * as Dialog from "@radix-ui/react-dialog"
import { X } from "lucide-react"
import { ArchitectureRoute } from "@/components/architecture-route"
import { useSite } from "@/components/site-provider"
import type { Project } from "@/types"

/** Wraps a button that opens the details, so focus returns to it on close. */
export function ProjectDialog({
  project,
  children,
}: {
  project: Project
  children: React.ReactNode
}) {
  const { t } = useSite()

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>{children}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[#0b1626]/70" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[820px] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[10px] bg-paper text-ink shadow-[0_24px_64px_rgb(11_22_38/0.35)]">
          <div className="flex items-start justify-between gap-4 px-5 pt-5 sm:px-10 sm:pt-8">
            <Dialog.Title className="text-balance pt-1.5 font-display text-2xl font-bold leading-tight sm:text-[1.75rem]">
              {project.title}
            </Dialog.Title>
            <Dialog.Close
              aria-label={t.close}
              className="-me-2 flex size-11 shrink-0 items-center justify-center rounded-[4px] transition-colors duration-150 hover:bg-mist"
            >
              <X aria-hidden="true" className="size-6" />
            </Dialog.Close>
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-label={t.projects.region}
            className="overflow-y-auto px-5 pb-8 pt-4 -outline-offset-4! sm:px-10 sm:pb-10"
          >
            <Dialog.Description className="max-w-[68ch] text-[1.0625rem] leading-relaxed text-ink-2">
              {project.longDescription.trim()}
            </Dialog.Description>

            {project.architecture && (
              <>
                <h4 className="mb-5 mt-10 font-display text-lg font-bold">{t.projects.architecture}</h4>
                <ArchitectureRoute architecture={project.architecture} draw />
              </>
            )}

            <h4 className="mb-3 mt-10 font-display text-lg font-bold">{t.projects.done}</h4>
            <ul className="max-w-[68ch] list-disc space-y-2 ps-5 text-[1.0625rem] leading-normal marker:text-line">
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>

            <h4 className="mb-3 mt-10 font-display text-lg font-bold">{t.projects.builtWith}</h4>
            <p className="max-w-[68ch] text-[1.0625rem] leading-relaxed text-ink-2">
              {project.techStack.join(t.comma)}
            </p>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
