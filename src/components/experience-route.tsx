import { ChevronDown } from "lucide-react"
import type { Site } from "@/lib/i18n"
import { formatPeriod } from "@/lib/i18n/format"
import { cn } from "@/lib/utils"

export function ExperienceRoute({ site: { t, jobs } }: { site: Site }) {
  return (
    <ol aria-label={t.experience.list}>
      {jobs.map((job, i) => {
        const isLast = i === jobs.length - 1
        const isCurrent = job.endDate === "Present"
        return (
          <li key={job.id} className={cn("relative ps-9 lg:ms-56 lg:ps-12", !isLast && "pb-10 lg:pb-12")}>
            {!isLast && (
              <span
                aria-hidden="true"
                className="absolute -bottom-2.5 start-[5.5px] top-4 w-[3px] bg-line/40"
              >
                <span className="experience-route-line block h-full origin-top bg-route" />
              </span>
            )}
            <span
              aria-hidden="true"
              className={cn(
                "absolute start-0 top-2.5 size-3.5 rounded-full border-[3px] border-route!",
                isCurrent ? "bg-route" : "bg-paper"
              )}
            />

            <details open={i === 0} className="experience-details group">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 [&::-webkit-details-marker]:hidden">
                <div>
                  <h3 className="text-balance font-display text-[1.375rem] font-bold leading-snug decoration-route decoration-[3px] underline-offset-[6px] [summary:hover_&]:underline">
                    {job.role.replace(" | ", t.comma)}
                  </h3>
                  <p className="mt-1 text-[1.0625rem] leading-normal">{job.company}</p>
                  <p className="text-base leading-normal text-ink-2 lg:absolute lg:-start-56 lg:top-1 lg:w-48">
                    {formatPeriod(job.startDate, job.endDate, t)}
                  </p>
                </div>
                <span className="-mt-1.5 flex size-11 shrink-0 items-center justify-center text-route">
                  <ChevronDown
                    aria-hidden="true"
                    className="size-6 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
                  />
                </span>
              </summary>

              <div className="max-w-[68ch] pt-5">
                <p className="text-[1.0625rem] leading-relaxed">{job.description}</p>
                <ul className="mt-4 list-disc space-y-2 ps-5 text-[1.0625rem] leading-normal marker:text-line">
                  {job.achievements
                    .filter((achievement) => achievement !== job.description)
                    .map((achievement) => (
                      <li key={achievement}>{achievement}</li>
                    ))}
                </ul>
                <p className="mt-5 text-base leading-normal text-ink-2">
                  {job.technologies.join(t.comma)}
                </p>
                <p className="mt-1 text-base leading-normal text-ink-2">
                  {[job.type, job.location].join(t.comma)}
                </p>
              </div>
            </details>
          </li>
        )
      })}
    </ol>
  )
}
