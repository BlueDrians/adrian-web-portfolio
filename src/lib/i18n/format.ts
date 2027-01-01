import type { Site } from "./index"

type T = Pick<Site["t"], "months" | "since" | "period">

/** Puts values in place of the {words} of a text. */
export const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (whole, key) => String(values[key] ?? whole))

/** Takes "YYYY-MM" or "YYYY-MM-DD". */
export function formatMonth(date: string, t: T): string {
  const [year, month] = date.split("-").map(Number)
  return `${t.months[month - 1]} ${year}`
}

/** Takes the "YYYY-MM" dates in EXPERIENCES, where the end can be "Present". */
export function formatPeriod(start: string, end: string, t: T): string {
  const from = formatMonth(start, t)
  return end === "Present"
    ? fill(t.since, { start: from })
    : fill(t.period, { start: from, end: formatMonth(end, t) })
}
