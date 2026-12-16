import { NextResponse } from "next/server";
import { GITHUB_USERNAME } from "@/constants/data";
import type {
  GitHubActivityItem,
  GitHubContributionDay,
  GitHubDashboardData,
  GitHubRepositorySummary,
} from "@/types";

const API_BASE = "https://api.github.com";
const CACHE_HEADERS = {
  "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
};

interface GitHubProfileResponse {
  login: string;
  name: string | null;
  bio: string | null;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
}

interface GitHubRepositoryResponse {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
}

interface GitHubEventResponse {
  id: string;
  type: string;
  repo: { name: string };
  created_at: string;
}

interface GitHubCalendarResponse {
  data?: {
    user?: {
      contributionsCollection?: {
        contributionCalendar?: {
          weeks: Array<{
            contributionDays: Array<{
              date: string;
              contributionCount: number;
              color: string;
            }>;
          }>;
        };
      };
    };
  };
  errors?: Array<{ message: string }>;
}

async function getGitHubJson<T>(
  url: string,
  headers: HeadersInit
): Promise<T> {
  const response = await fetch(url, {
    cache: "force-cache",
    headers,
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error(`GitHub API request failed with status ${response.status}`);
  }

  return (await response.json()) as T;
}

async function getContributionCalendar(
  token: string | undefined
): Promise<GitHubContributionDay[] | null> {
  if (!token) return null;

  try {
    const query = `
      query PortfolioContributions {
        user(login: "${GITHUB_USERNAME}") {
          contributionsCollection {
            contributionCalendar {
              weeks {
                contributionDays {
                  date
                  contributionCount
                  color
                }
              }
            }
          }
        }
      }
    `;
    const response = await getGitHubJson<GitHubCalendarResponse>(
      `${API_BASE}/graphql?query=${encodeURIComponent(query)}`,
      {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${token}`,
        "X-GitHub-Api-Version": "2022-11-28",
      }
    );

    if (response.errors?.length) {
      throw new Error(response.errors.map(({ message }) => message).join("; "));
    }

    const weeks =
      response.data?.user?.contributionsCollection?.contributionCalendar?.weeks;
    if (!weeks) throw new Error("GitHub contribution data was not returned.");

    return weeks.flatMap((week) =>
      week.contributionDays.map((day) => ({
        date: day.date,
        count: day.contributionCount,
        color: day.color,
      }))
    );
  } catch (error) {
    console.error("GitHub contribution calendar unavailable:", error);
    return null;
  }
}

export async function GET() {
  try {
    const token = process.env.GITHUB_TOKEN;
    const headers: HeadersInit = {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };

    const profile = await getGitHubJson<GitHubProfileResponse>(
      `${API_BASE}/users/${GITHUB_USERNAME}`,
      headers
    );
    const pageCount = Math.max(1, Math.ceil(profile.public_repos / 100));
    const repoPages = await Promise.all(
      Array.from({ length: pageCount }, (_, index) =>
        getGitHubJson<GitHubRepositoryResponse[]>(
          `${API_BASE}/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated&page=${index + 1}`,
          headers
        )
      )
    );
    const events = await getGitHubJson<GitHubEventResponse[]>(
      `${API_BASE}/users/${GITHUB_USERNAME}/events/public?per_page=8`,
      headers
    );

    const allRepositories = repoPages.flat();
    const repositories: GitHubRepositorySummary[] = allRepositories
      .slice()
      .sort((left, right) => right.updated_at.localeCompare(left.updated_at))
      .slice(0, 6)
      .map((repository) => ({
        name: repository.name,
        description: repository.description,
        url: repository.html_url,
        language: repository.language,
        stars: repository.stargazers_count,
        updatedAt: repository.updated_at,
      }));
    const activity: GitHubActivityItem[] = events.map((event) => ({
      id: event.id,
      type: event.type,
      repository: event.repo.name,
      createdAt: event.created_at,
    }));

    const data: GitHubDashboardData = {
      profile: {
        login: profile.login,
        name: profile.name,
        bio: profile.bio,
        url: profile.html_url,
        publicRepos: profile.public_repos,
        followers: profile.followers,
        following: profile.following,
      },
      totalStars: allRepositories.reduce(
        (total, repository) => total + repository.stargazers_count,
        0
      ),
      languages: Array.from(
        new Set(
          allRepositories
            .map((repository) => repository.language)
            .filter((language): language is string => Boolean(language))
        )
      ).sort(),
      repositories,
      activity,
      contributionCalendar: await getContributionCalendar(token),
    };

    return NextResponse.json(data, { headers: CACHE_HEADERS });
  } catch (error) {
    console.error("GitHub dashboard request failed:", error);
    return NextResponse.json(
      { error: "GitHub activity is temporarily unavailable." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}
