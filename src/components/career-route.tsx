"use client"

import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { EXPERIENCES } from "@/lib/data"
import { isPageCovered, PAGE_OPENED } from "@/components/loading-screen"
import { useSite } from "@/components/site-provider"
import { formatPeriod } from "@/lib/i18n/format"
import { cn } from "@/lib/utils"

gsap.registerPlugin(useGSAP)

const DRAW_SECONDS = 1.4

// Heights in px inside the 350px wide-screen chart. Every stop sits higher than
// the one before it. Labels hang below the line, or sit above it and end at
// their stop, so they never cross the climbing line.
const PLACEMENT = [
  { y: 260, label: "below" },
  { y: 222, label: "below" },
  { y: 182, label: "above" },
  { y: 160, label: "below" },
  { y: 108, label: "above" },
] as const

function monthIndex(date: string) {
  const [year, month] = date.split("-").map(Number)
  return year * 12 + month - 1
}

const ordered = [...EXPERIENCES].sort(
  (a, b) => monthIndex(a.startDate) - monthIndex(b.startDate)
)
const first = monthIndex(ordered[0].startDate)
const span = monthIndex(ordered[ordered.length - 1].startDate) - first

const STOPS = ordered.map((job, i) => {
  const start = monthIndex(job.startDate)
  const next = ordered[i + 1]
  return {
    id: job.id,
    isCurrent: job.endDate === "Present",
    x: ((start - first) / span) * 100,
    monthsToNext: next ? monthIndex(next.startDate) - start : 0,
    ...PLACEMENT[i % PLACEMENT.length],
  }
})

const LINE = STOPS.map((stop) => `${stop.x},${stop.y}`).join(" ")

// When an ease of power2.inOut reaches a given fraction of the line.
function timeAt(fraction: number) {
  return fraction < 0.5
    ? Math.cbrt(fraction / 4)
    : 1 - Math.cbrt(2 * (1 - fraction)) / 2
}

export function CareerRoute() {
  const { t, jobs } = useSite()
  const root = useRef<HTMLOListElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const list = root.current
        if (!list) return

        const route = gsap.timeline({ paused: true })
        route.fromTo(
          list,
          { "--drawn": "0%" },
          { "--drawn": "100%", duration: DRAW_SECONDS, ease: "power2.inOut" },
          0
        )

        const reachedAt = STOPS.map((stop) => timeAt(stop.x / 100) * DRAW_SECONDS)

        gsap.utils.toArray<HTMLElement>("[data-node]", list).forEach((node, i) => {
          route.fromTo(
            node,
            { scale: 0 },
            { scale: 1, duration: 0.25, ease: "power2.out" },
            reachedAt[i]
          )
        })

        gsap.utils.toArray<HTMLElement>("[data-segment]", list).forEach((segment, i) => {
          route.fromTo(
            segment,
            { scaleY: 0 },
            {
              scaleY: 1,
              duration: reachedAt[i + 1] - reachedAt[i],
              ease: "none",
            },
            reachedAt[i]
          )
        })

        // Nobody would see it behind the loading screen
        const play = () => route.play()
        if (!isPageCovered()) play()
        addEventListener(PAGE_OPENED, play, { once: true })
        return () => removeEventListener(PAGE_OPENED, play)
      })
    },
    { scope: root }
  )

  return (
    <ol
      ref={root}
      aria-label={t.hero.route}
      className="career-route relative lg:h-[350px]"
    >
      <li aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 hidden lg:block">
        <svg
          viewBox="0 0 100 350"
          preserveAspectRatio="none"
          className="career-route-line h-full w-full overflow-visible rtl:-scale-x-100"
        >
          <polyline
            points={LINE}
            fill="none"
            stroke="var(--route)"
            strokeWidth={3}
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </li>

      {STOPS.map((stop, i) => {
        const isLast = i === STOPS.length - 1
        const job = jobs.find((item) => item.id === stop.id)!
        return (
          <li
            key={stop.id}
            style={
              {
                "--x": `${stop.x}%`,
                "--y": `${stop.y}px`,
                "--gap": `${stop.monthsToNext * 4}px`,
              } as React.CSSProperties
            }
            className={cn(
              "relative ps-9 lg:absolute lg:start-(--x) lg:top-(--y) lg:p-0",
              !isLast && "pb-[calc(1.5rem+var(--gap))]"
            )}
          >
            {!isLast && (
              <span
                aria-hidden="true"
                data-segment
                className="career-route-segment absolute bottom-[-0.75rem] start-[5.5px] top-3 w-[3px] origin-top bg-route lg:hidden"
              />
            )}
            <span
              aria-hidden="true"
              data-node
              className={cn(
                "career-route-node absolute start-0 z-20 top-[5px] size-3.5 rounded-full border-[3px] border-route! lg:-start-[7px] lg:-top-[7px]",
                stop.isCurrent ? "bg-route" : "bg-paper"
              )}
            />
            <div
              className={cn(
                "career-route-label w-fit lg:absolute lg:w-max",
                stop.label === "below"
                  ? "lg:start-0 lg:top-4"
                  : "lg:bottom-4 lg:end-0 lg:text-end"
              )}
            >
              <p className="font-display text-base font-bold leading-snug text-ink">
                {job.role.split(" | ")[0]}
              </p>
              <p className="text-base leading-snug text-ink-2">{job.company}</p>
              <p className="text-base leading-snug text-ink-2">{formatPeriod(job.startDate, job.endDate, t)}</p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
