import { NextResponse } from "next/server";

const query = `
  query($login: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $login) {
      contributionsCollection(from: $from, to: $to) {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              contributionCount
              date
              weekday
            }
          }
        }
      }
    }
  }
`;

export async function GET() {
  try {
    const now = new Date();

    const from = new Date();
    from.setFullYear(now.getFullYear() - 1);

    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      },
      body: JSON.stringify({
        query,
        variables: {
          login: process.env.GITHUB_USERNAME || "BlueDrians",
          from: from.toISOString(),
          to: now.toISOString(),
        },
      }),
      next: {
        revalidate: 3600,
      },
    });

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status}`);
    }

    const json = await response.json();

    if (json.errors) {
      throw new Error(
        json.errors[0]?.message || "GitHub GraphQL error"
      );
    }

    const calendar =
      json.data?.user?.contributionsCollection?.contributionCalendar;

    if (!calendar) {
      throw new Error("Contribution calendar not found");
    }

    return NextResponse.json(calendar);
  } catch (error) {
    console.error("GitHub contribution error:", error);

    return NextResponse.json(
      {
        error: "Failed to fetch GitHub contributions",
      },
      {
        status: 500,
      }
    );
  }
}