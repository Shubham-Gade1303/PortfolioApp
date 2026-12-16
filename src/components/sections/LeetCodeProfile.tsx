import { ExternalLink, Code2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PORTFOLIO_LEETCODE_URL, RESUME_LEETCODE_URL } from "@/constants/data";

export function LeetCodeProfile() {
  return (
    <section id="leetcode" className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          index="10."
          label="coding profile"
          title="LeetCode"
          description="A direct profile link, without unverified or scraped statistics."
        />
        <div className="leetcode-profile-card">
          <span className="leetcode-profile-icon" aria-hidden="true">
            <Code2 size={22} />
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold">Coding profile</h3>
            <p className="mt-1 text-sm text-[var(--color-text-muted)]">
              Automated access to LeetCode profile data is unavailable. The handle
              linked in the portfolio differs from the one listed in the resume,
              so no problem counts or ratings are shown.
            </p>
          </div>
          <a
            href={PORTFOLIO_LEETCODE_URL}
            target="_blank"
            rel="noreferrer"
            className="project-action"
          >
            View current portfolio link <ExternalLink size={14} aria-hidden="true" />
          </a>
          <a
            href={RESUME_LEETCODE_URL}
            target="_blank"
            rel="noreferrer"
            className="project-action"
          >
            View resume link <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>
      </Container>
    </section>
  );
}
