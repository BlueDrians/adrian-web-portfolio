"use client";

import { motion } from "motion/react";
import {
  GitBranch,
  GitCommit,
  GitPullRequest,
  Star,
  ExternalLink,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/brand-icons";
import { useEffect, useState } from "react";
import { SectionBackground } from "@/components/backgrounds/section-background"

const SectionHeader = ({
  badge,
  title,
  subtitle,
}: {
  badge: string;
  title: string;
  subtitle: string;
}) => (
  <div className="mb-16 text-center">
    <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-[#4285F4] bg-[#4285F4]/10 rounded-full">
      {badge}
    </span>

    <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl dark:text-[#E8ECEF] text-[#0F172A]">
      {title}
    </h2>

    <p className="max-w-2xl mx-auto text-lg dark:text-[#94A3B8] text-[#475569]">
      {subtitle}
    </p>
  </div>
);

const REPOS = [
  {
    id: 1,
    name: "gcp-terraform-modules",
    description:
      "Reusable Terraform modules for provisioning scalable GCP infrastructure.",
    language: "HCL",
    color: "#844FBA",
    stars: 0,
    forks: 0,
  },
  {
    id: 2,
    name: "naikkuy-android-project",
    description:
      "An innovative Android mobile application providing efficient, secure, and user-friendly transportation solutions.",
    language: "Javascript",
    color: "#89e051",
    stars: 0,
    forks: 0,
  },
  {
    id: 3,
    name: "cloud-run-app-prod",
    description:
      "Production-ready Cloud Run portfolio backend with FastAPI, Docker, Cloud SQL, Secret Manager, Cloud Build CI/CD, Terraform, monitoring, and architecture docs",
    language: "HCL",
    color: "#3572A5",
    stars: 0,
    forks: 0,
  },
  {
    id: 4,
    name: "gcp-cost-optimization",
    description:
      "FinOps and GCP cost optimization dashboard with simulated billing export, BigQuery SQL, rightsizing recommendations, budget alerts, executive summary, and Terraform samples.",
    language: "Python",
    color: "#00ADD8",
    stars: 0,
    forks: 0,
  },
];

type ContributionDay = {
  contributionCount: number;
  date: string;
  weekday: number;
};

type ContributionWeek = {
  contributionDays: ContributionDay[];
};

type ContributionCalendar = {
  totalContributions: number;
  weeks: ContributionWeek[];
};

const getContributionLevel = (count: number) => {
  if (count === 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 9) return 3;
  return 4;
};

const getContributionClass = (count: number) => {
  switch (getContributionLevel(count)) {
    case 0:
      return "dark:bg-[#161B22] bg-[#EBEDF0]";

    case 1:
      return "bg-[#0E4429]";

    case 2:
      return "bg-[#006D32]";

    case 3:
      return "bg-[#26A641]";

    case 4:
      return "bg-[#39D353]";

    default:
      return "dark:bg-[#161B22] bg-[#EBEDF0]";
  }
};

const formatDate = (date: string) => {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

export default function GitHubSection() {
  const [contributions, setContributions] =
    useState<ContributionCalendar | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContributions = async () => {
      try {
        const response = await fetch("/api/github/contributions");

        if (!response.ok) {
          throw new Error("Failed to fetch GitHub contributions");
        }

        const data: ContributionCalendar = await response.json();

        setContributions(data);
      } catch (error) {
        console.error("GitHub contribution error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchContributions();
  }, []);

  return (
    <section
      id="github"
      className="py-24 lg:py-32 relative overflow-hidden bg-[var(--color-bg-surface)]"
    >
      <SectionBackground variant="github" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="GITHUB"
          title="Open Source"
          subtitle="Building in public on GitHub"
        />

        {/* GitHub Profile */}
        <div className="flex flex-col items-center justify-center mb-12">
          <div className="flex items-center gap-3 mb-6">
            <GithubIcon className="w-8 h-8 dark:text-[#E8ECEF] text-[#0F172A]" />

            <h3 className="text-2xl font-bold dark:text-[#E8ECEF] text-[#0F172A]">
              @BlueDrians
            </h3>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 dark:bg-white/5 bg-black/5 rounded-lg border dark:border-white/10 border-black/10">
              <GitCommit className="w-5 h-5 text-[#34A853]" />

              <span className="font-semibold dark:text-[#E8ECEF] text-[#0F172A]">
                New Contributions
              </span>
            </div>

            <div className="flex items-center gap-2 px-4 py-2 dark:bg-white/5 bg-black/5 rounded-lg border dark:border-white/10 border-black/10">
              <GitBranch className="w-5 h-5 text-[#4285F4]" />

              <span className="font-semibold dark:text-[#E8ECEF] text-[#0F172A]">
                New Repositories
              </span>
            </div>

            <div className="flex items-center gap-2 px-4 py-2 dark:bg-white/5 bg-black/5 rounded-lg border dark:border-white/10 border-black/10">
              <Star className="w-5 h-5 text-[#FBBC05]" />

              <span className="font-semibold dark:text-[#E8ECEF] text-[#0F172A]">
                New Stars
              </span>
            </div>
          </div>
        </div>

        {/* Repositories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {REPOS.map((repo, index) => (
            <motion.div
              key={repo.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="flex flex-col p-6 dark:bg-white/5 bg-white backdrop-blur-xl border dark:border-white/10 border-black/10 rounded-2xl shadow-xl transition-all"
            >
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-lg font-bold dark:text-[#E8ECEF] text-[#0F172A] flex items-center gap-2">
                  <GithubIcon className="w-5 h-5" />
                  {repo.name}
                </h4>

                <a
                  href={`https://github.com/BlueDrians/${repo.name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#94A3B8] hover:text-[#4285F4] transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              <p className="text-sm dark:text-[#94A3B8] text-[#475569] mb-6 flex-grow">
                {repo.description}
              </p>

              <div className="flex items-center gap-4 text-xs dark:text-[#94A3B8] text-[#475569]">
                <div className="flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: repo.color }}
                  />
                  {repo.language}
                </div>

                <div className="flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5" />
                  {repo.stars}
                </div>

                <div className="flex items-center gap-1.5">
                  <GitPullRequest className="w-3.5 h-3.5" />
                  {repo.forks}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Contribution Calendar */}
        <div className="w-full max-w-5xl mx-auto mb-12 p-6 dark:bg-[#0D1117] bg-white backdrop-blur-xl border dark:border-white/10 border-black/10 rounded-2xl shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <h4 className="text-sm font-semibold dark:text-[#E8ECEF] text-[#0F172A]">
              {loading
                ? "Contribution Activity"
                : `${contributions?.totalContributions ?? 0} contributions in the last year`}
            </h4>
          </div>

          {loading ? (
            <div className="flex justify-center py-10">
              <div className="w-6 h-6 border-2 border-[#39D353] border-t-transparent rounded-full animate-spin" />
            </div>
          ) : contributions ? (
            <div className="overflow-x-auto pb-2">
              <div className="min-w-[850px]">
                {/* Month labels */}
                <div className="ml-10 flex mb-2 text-xs dark:text-[#8B949E] text-[#64748B]">
                  {contributions.weeks.map((week, index) => {
                    const firstDay = week.contributionDays[0];

                    if (!firstDay) return null;

                    const date = new Date(`${firstDay.date}T00:00:00`);

                    // Show month only when the week starts near a new month
                    if (date.getDate() > 7) {
                      return (
                        <div
                          key={index}
                          className="w-4 mr-[3px]"
                        />
                      );
                    }

                    return (
                      <div
                        key={index}
                        className="w-4 mr-[3px] whitespace-nowrap"
                      >
                        {date.toLocaleDateString("en-US", {
                          month: "short",
                        })}
                      </div>
                    );
                  })}
                </div>

                <div className="flex">
                  {/* Weekday labels */}
                  <div className="flex flex-col gap-1 mr-2 pt-0">
                    <div className="h-3" />

                    <span className="h-3 text-[10px] leading-3 dark:text-[#8B949E] text-[#64748B]">
                      Mon
                    </span>

                    <span className="h-3 text-[10px] leading-3 dark:text-[#8B949E] text-[#64748B]">
                      Wed
                    </span>

                    <span className="h-3 text-[10px] leading-3 dark:text-[#8B949E] text-[#64748B]">
                      Fri
                    </span>
                  </div>

                  {/* Contribution grid */}
                  <div className="flex gap-[3px]">
                    {contributions.weeks.map((week, weekIndex) => (
                      <div
                        key={weekIndex}
                        className="flex flex-col gap-1"
                      >
                        {week.contributionDays.map((day) => (
                          <div
                            key={day.date}
                            className={`w-3.5 h-3.5 rounded-[3px] transition-all hover:ring-2 hover:ring-[#58A6FF] hover:ring-offset-1 hover:ring-offset-[#0D1117] ${getContributionClass(
                              day.contributionCount
                            )}`}
                            title={`${day.contributionCount} contributions on ${formatDate(
                              day.date
                            )}`}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Legend */}
                <div className="flex items-center justify-end gap-2 mt-4">
                  <span className="text-[11px] dark:text-[#8B949E] text-[#64748B]">
                    Less
                  </span>

                  <div className="w-3.5 h-3.5 rounded-[3px] dark:bg-[#161B22] bg-[#EBEDF0]" />

                  <div className="w-3.5 h-3.5 rounded-[3px] bg-[#0E4429]" />
                  <div className="w-3.5 h-3.5 rounded-[3px] bg-[#006D32]" />
                  <div className="w-3.5 h-3.5 rounded-[3px] bg-[#26A641]" />
                  <div className="w-3.5 h-3.5 rounded-[3px] bg-[#39D353]" />

                  <span className="text-[11px] dark:text-[#8B949E] text-[#64748B]">
                    More
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-10 text-sm dark:text-[#8B949E] text-[#64748B]">
              Unable to load GitHub contributions.
            </div>
          )}
        </div>

        {/* GitHub Button */}
        <div className="text-center">
          <a
            href="https://github.com/BlueDrians"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white bg-[#0F172A] hover:bg-[#1E293B] dark:bg-white/10 dark:hover:bg-white/20 transition-colors border border-transparent rounded-lg"
          >
            <GithubIcon className="w-4 h-4 mr-2" />
            View GitHub Profile
          </a>
        </div>
      </div>
    </section>
  );
}