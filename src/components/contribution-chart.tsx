import type { ContributionCalendar, ContributionDay } from "@/lib/github"
import type { Site } from "@/lib/i18n"
import { fill, formatMonth } from "@/lib/i18n/format"

const CELL = 12
const STEP = 14

const LEVEL_FILL: Record<ContributionDay["contributionLevel"], string> = {
  NONE: "var(--paper)",
  FIRST_QUARTILE: "color-mix(in oklab, var(--route) 35%, var(--paper))",
  SECOND_QUARTILE: "color-mix(in oklab, var(--route) 58%, var(--paper))",
  THIRD_QUARTILE: "color-mix(in oklab, var(--route) 80%, var(--paper))",
  FOURTH_QUARTILE: "var(--route)",
}

export function ContributionChart({
  calendar,
  site: { lang, t },
}: {
  calendar: ContributionCalendar
  site: Site
}) {
  const { weeks, totalContributions } = calendar

  const months = new Map<string, { label: string; week: number; total: number }>()
  weeks.forEach((week, index) => {
    for (const day of week.contributionDays) {
      const key = day.date.slice(0, 7)
      const month = months.get(key) ?? { label: day.date, week: index, total: 0 }
      month.total += day.contributionCount
      months.set(key, month)
    }
  })
  // The first month is usually cut short, so its label would touch the next one
  const labels = [...months.values()].filter(
    (month, index, all) => (all[index + 1]?.week ?? weeks.length) - month.week >= 3,
  )
  const summary = [...months.values()]
    .map((month) => `${formatMonth(month.label, t)}: ${month.total}`)
    .join(t.comma)

  return (
    <figure>
      <figcaption className="text-[1.0625rem]">
        {fill(totalContributions === 1 ? t.github.yearOne : t.github.yearOther, {
          count: totalContributions.toLocaleString(lang === "id" ? "id-ID" : "en-US"),
        })}
      </figcaption>
      <svg
        role="img"
        aria-label={fill(t.github.perMonth, { summary })}
        viewBox={`0 0 ${weeks.length * STEP - (STEP - CELL)} ${7 * STEP - (STEP - CELL)}`}
        className="mt-4 block w-full"
      >
        {weeks.map((week, index) =>
          week.contributionDays.map((day) => (
            <rect
              key={day.date}
              x={index * STEP}
              y={day.weekday * STEP}
              width={CELL}
              height={CELL}
              style={{ fill: LEVEL_FILL[day.contributionLevel] }}
            >
              <title>
                {fill(day.contributionCount === 1 ? t.github.dayOne : t.github.dayOther, {
                  count: day.contributionCount,
                  date: `${Number(day.date.slice(8))} ${formatMonth(day.date, t)}`,
                })}
              </title>
            </rect>
          )),
        )}
      </svg>
      <div aria-hidden="true" dir="ltr" className="relative mt-2 h-5 text-sm text-ink-2">
        {labels.map((month, index) => (
          <span
            key={month.label}
            className={`absolute ${index % 3 === 0 ? "" : "max-sm:hidden"}`}
            style={{ left: `${(month.week / weeks.length) * 100}%` }}
          >
            {t.months[Number(month.label.slice(5, 7)) - 1]}
          </span>
        ))}
      </div>
      <div aria-hidden="true" className="mt-3 flex items-center gap-1 text-sm text-ink-2">
        <span className="me-1">{t.github.fewer}</span>
        {Object.values(LEVEL_FILL).map((fill) => (
          <span key={fill} className="size-3" style={{ background: fill }} />
        ))}
        <span className="ms-1">{t.github.more}</span>
      </div>
    </figure>
  )
}
