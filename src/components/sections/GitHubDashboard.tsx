"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ExternalLink,
  GitFork,
  RefreshCw,
  Star,
} from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GITHUB_USERNAME } from "@/constants/data";
import type { GitHubDashboardData } from "@/types";

function eventLabel(type: string) {
  return type.replace(/Event$/, "").replace(/([a-z])([A-Z])/g, "$1 $2");
}

function formatUpdatedAt(value: string) {
  return new Date(value).toLocaleDateString(undefined, {
    month: "short",
    year: "numeric",
  });
}

function DashboardSkeleton() {
  return (
    <div className="github-dashboard-skeleton" aria-label="Loading GitHub activity">
      {Array.from({ length: 4 }, (_, index) => (
        <div key={index} className="github-skeleton-card" />
      ))}
    </div>
  );
}

export function GitHubDashboard() {
  const [data, setData] = useState<GitHubDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/github", { signal: controller.signal })
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok) {
          throw new Error(
            typeof result.error === "string"
              ? result.error
              : "GitHub activity is temporarily unavailable."
          );
        }
        return result as GitHubDashboardData;
      })
      .then(setData)
      .catch((cause: unknown) => {
        if (controller.signal.aborted) return;
        setError(
          cause instanceof Error
            ? cause.message
            : "GitHub activity is temporarily unavailable."
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [retry]);

  const retryLoading = () => {
    setLoading(true);
    setError(null);
    setRetry((count) => count + 1);
  };

  const profileUrl = data?.profile.url ?? `https://github.com/${GITHUB_USERNAME}`;

  return (
    <section id="github" className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          index="09."
          label="github"
          title="GitHub activity"
          description="Public profile and repository information fetched from the GitHub API."
        />

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="font-[family-name:var(--font-display)] text-xl font-semibold">
              {data?.profile.name ?? data?.profile.login ?? GITHUB_USERNAME}
            </p>
            {data?.profile.bio && (
              <p className="mt-1 max-w-2xl text-sm text-[var(--color-text-muted)]">
                {data.profile.bio}
              </p>
            )}
          </div>
          <a
            href={profileUrl}
            target="_blank"
            rel="noreferrer"
            className="project-action"
          >
            <FaGithub size={15} aria-hidden="true" />
            View GitHub profile
            <ExternalLink size={13} aria-hidden="true" />
          </a>
        </div>

        {loading && <DashboardSkeleton />}

        {error && (
          <div className="github-dashboard-message" role="status">
            <p>{error}</p>
            <button type="button" onClick={retryLoading}>
              <RefreshCw size={15} aria-hidden="true" /> Try again
            </button>
            <a href={profileUrl} target="_blank" rel="noreferrer">
              Open GitHub directly <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        )}

        {data && !error && (
          <>
            <dl className="github-stats-grid">
              {[
                ["Public repositories", data.profile.publicRepos],
                ["Followers", data.profile.followers],
                ["Following", data.profile.following],
                ["Repository stars", data.totalStars],
              ].map(([label, value]) => (
                <div key={label} className="github-stat-card">
                  <dt>{label}</dt>
                  <dd>{value.toLocaleString()}</dd>
                </div>
              ))}
            </dl>

            {data.languages.length > 0 && (
              <div className="mt-8">
                <h3 className="text-sm font-semibold">Languages in public repositories</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {data.languages.map((language) => (
                    <li key={language} className="project-tech-badge">
                      {language}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-10 grid min-w-0 gap-8 lg:grid-cols-[1.3fr_0.7fr]">
              <div className="min-w-0">
                <h3 className="mb-4 text-xl font-semibold">Recently updated repositories</h3>
                {data.repositories.length === 0 ? (
                  <p className="text-sm text-[var(--color-text-muted)]">
                    No public repositories are available to display.
                  </p>
                ) : (
                  <div className="grid min-w-0 gap-4 sm:grid-cols-2">
                    {data.repositories.map((repository) => (
                      <a
                        key={repository.url}
                        href={repository.url}
                        target="_blank"
                        rel="noreferrer"
                        className="github-repository-card"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <h4 className="break-all font-semibold">{repository.name}</h4>
                          <ArrowUpRight size={15} className="shrink-0" aria-hidden="true" />
                        </div>
                        <p className="mt-2 line-clamp-2 min-h-10 text-sm text-[var(--color-text-muted)]">
                          {repository.description ?? "No description provided."}
                        </p>
                        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[var(--color-text-muted)]">
                          {repository.language && <span>{repository.language}</span>}
                          <span className="inline-flex items-center gap-1">
                            <Star size={13} aria-hidden="true" /> {repository.stars}
                          </span>
                          <span>Updated {formatUpdatedAt(repository.updatedAt)}</span>
                        </div>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <div className="min-w-0">
                <h3 className="mb-4 text-xl font-semibold">Recent public activity</h3>
                {data.activity.length === 0 ? (
                  <p className="text-sm text-[var(--color-text-muted)]">
                    No recent public activity was returned by GitHub.
                  </p>
                ) : (
                  <ol className="github-activity-list">
                    {data.activity.map((item) => (
                      <li key={item.id}>
                        <span className="github-activity-icon">
                          <GitFork size={14} aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="font-medium">{eventLabel(item.type)}</p>
                          <a
                            href={`https://github.com/${item.repository}`}
                            target="_blank"
                            rel="noreferrer"
                            className="break-all text-xs text-[var(--color-accent)]"
                          >
                            {item.repository}
                          </a>
                          <p className="mt-1 text-xs text-[var(--color-text-muted)]">
                            {formatUpdatedAt(item.createdAt)}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            </div>

            {data.contributionCalendar && data.contributionCalendar.length > 0 && (
              <div className="mt-10">
                <h3 className="mb-3 text-xl font-semibold">Contribution calendar</h3>
                <div
                  className="github-contribution-calendar"
                  role="group"
                  aria-label="GitHub public contribution calendar"
                >
                  {data.contributionCalendar.map((day) => (
                    <span
                      key={day.date}
                      className="github-contribution-day"
                      role="img"
                      aria-label={`${day.count} contributions on ${day.date}`}
                      style={{ backgroundColor: day.color }}
                      title={`${day.count} contributions on ${day.date}`}
                    />
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </Container>
    </section>
  );
}
