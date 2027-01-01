"use client"

import { useSite } from "@/components/site-provider"
import { cn } from "@/lib/utils"

interface ArchitectureRouteProps {
  /** Steps separated by " → ", as written in PROJECTS. */
  architecture: string
  /** "responsive" runs left to right from the lg breakpoint. */
  layout?: "responsive" | "vertical"
  /** Stays grey until its .group parent is hovered or focused. */
  quiet?: boolean
  /** Draws the route once, in the direction the data flows. */
  draw?: boolean
}

export function ArchitectureRoute({
  architecture,
  layout = "responsive",
  quiet = false,
  draw = false,
}: ArchitectureRouteProps) {
  const { t } = useSite()
  const steps = architecture.split(" → ")
  const wide = layout === "responsive"

  return (
    <ol
      aria-label={t.projects.steps}
      className={cn(wide && "lg:flex", draw && "architecture-route-draw")}
    >
      {steps.map((step, i) => {
        const isLast = i === steps.length - 1
        return (
          <li
            key={step}
            style={{ "--step": i } as React.CSSProperties}
            className={cn(
              "relative ps-8",
              !isLast && "pb-5",
              wide && "lg:pb-0 lg:ps-0 lg:pt-8",
              wide && (isLast ? "lg:max-w-44" : "lg:flex-1 lg:pe-6")
            )}
          >
            {!isLast && (
              <span
                aria-hidden="true"
                className={cn(
                  "architecture-route-line absolute -bottom-1.5 start-[5.5px] top-3 w-[3px] origin-top transition-colors duration-150",
                  wide &&
                    "lg:bottom-auto lg:start-0 lg:end-0 lg:top-[5.5px] lg:h-[3px] lg:w-auto lg:origin-left lg:rtl:origin-right",
                  quiet
                    ? "bg-line group-focus-within:bg-route group-hover:bg-route"
                    : "bg-route"
                )}
              />
            )}
            <span
              aria-hidden="true"
              className={cn(
                "absolute start-0 top-1.5 size-3.5 rounded-full border-[3px] bg-paper transition-colors duration-150",
                wide && "lg:top-0",
                quiet
                  ? "border-line! group-focus-within:border-route! group-hover:border-route!"
                  : "border-route!"
              )}
            />
            <span className="block font-display text-base leading-snug text-ink">
              <bdi>{step}</bdi>
            </span>
          </li>
        )
      })}
    </ol>
  )
}
