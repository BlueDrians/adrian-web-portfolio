import type { ContributionCalendar, ContributionDay } from "@/lib/github"

const CELL = 12
const STEP = 14

const LEVEL_FILL: Record<ContributionDay["contributionLevel"], string> = {
  NONE: "var(--paper)",
  FIRST_QUARTILE: "color-mix(in oklab, var(--route) 35%, var(--paper))",
  SECOND_QUARTILE: "color-mix(in oklab, var(--route) 58%, var(--paper))",
  THIRD_QUARTILE: "color-mix(in oklab, var(--route) 80%, var(--paper))",
  FOURTH_QUARTILE: "var(--route)",
}

const format = (date: string, options: Intl.DateTimeFormatOptions) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", { ...options, timeZone: "UTC" })

const plural = (count: number) => `${count.toLocaleString("en-US")} contribution${count === 1 ? "" : "s"}`

export function ContributionChart({ calendar }: { calendar: ContributionCalendar }) {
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
    .map((month) => `${format(month.label, { month: "long", year: "numeric" })}: ${month.total}`)
    .join(", ")

  return (
    <figure>
      <figcaption className="text-[1.0625rem]">
        {plural(totalContributions)} in the last year
      </figcaption>
      <svg
        role="img"
        aria-label={`Contributions per month. ${summary}.`}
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
                {`${plural(day.contributionCount)} on ${format(day.date, { month: "long", day: "numeric", year: "numeric" })}`}
              </title>
            </rect>
          )),
        )}
      </svg>
      <div aria-hidden="true" className="relative mt-2 h-5 text-sm text-ink-2">
        {labels.map((month, index) => (
          <span
            key={month.label}
            className={`absolute ${index % 3 === 0 ? "" : "max-sm:hidden"}`}
            style={{ left: `${(month.week / weeks.length) * 100}%` }}
          >
            {format(month.label, { month: "short" })}
          </span>
        ))}
      </div>
      <div aria-hidden="true" className="mt-3 flex items-center gap-1 text-sm text-ink-2">
        <span className="mr-1">Fewer</span>
        {Object.values(LEVEL_FILL).map((fill) => (
          <span key={fill} className="size-3" style={{ background: fill }} />
        ))}
        <span className="ml-1">More</span>
      </div>
    </figure>
  )
}
