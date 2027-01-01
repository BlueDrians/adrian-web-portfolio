import { PERSONAL_INFO } from "@/lib/data"

export interface ContributionDay {
  contributionCount: number
  contributionLevel:
    | "NONE"
    | "FIRST_QUARTILE"
    | "SECOND_QUARTILE"
    | "THIRD_QUARTILE"
    | "FOURTH_QUARTILE"
  date: string
  weekday: number
}

export interface ContributionCalendar {
  totalContributions: number
  weeks: { contributionDays: ContributionDay[] }[]
}

const QUERY = `
  query($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays { contributionCount contributionLevel date weekday }
          }
        }
      }
    }
  }
`

/** The last year of contributions, or null when GitHub cannot be read. */
export async function getContributions(): Promise<ContributionCalendar | null> {
  const token = process.env.GITHUB_TOKEN
  if (!token) return null

  try {
    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query: QUERY, variables: { login: PERSONAL_INFO.github } }),
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(10_000),
    })
    if (!response.ok) {
      console.warn(`GitHub contributions: GitHub answered ${response.status}`)
      return null
    }
    const json = await response.json()
    return json.data?.user?.contributionsCollection?.contributionCalendar ?? null
  } catch (error) {
    console.warn("GitHub contributions: could not reach GitHub", error)
    return null
  }
}
