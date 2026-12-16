import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProjectCaseStudy } from "@/components/projects/ProjectCaseStudy";
import {
  ACADEMIC_PROJECTS,
  PROFILE_IMAGE_PATH,
  PROJECTS,
  SITE,
  SITE_URL,
} from "@/constants/data";
import { getProjectScreenshots } from "@/lib/project-screenshots";

const ALL_PROJECTS = [...PROJECTS, ...ACADEMIC_PROJECTS];

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_PROJECTS.map(({ slug }) => ({ slug }));
}

async function findProject(slug: string) {
  return ALL_PROJECTS.find((project) => project.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await findProject(slug);
  if (!project) return { title: `Project not found | ${SITE.name}` };

  const canonicalUrl = `${SITE_URL}/projects/${project.slug}`;
  return {
    title: `${project.name} | ${SITE.name}`,
    description: project.description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: `${project.name} | ${SITE.name}`,
      description: project.description,
      url: canonicalUrl,
      siteName: SITE.name,
      type: "article",
      images: [PROFILE_IMAGE_PATH],
    },
    twitter: {
      card: "summary",
      title: `${project.name} | ${SITE.name}`,
      description: project.description,
      images: [PROFILE_IMAGE_PATH],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await findProject(slug);
  if (!project) notFound();

  const sourceDirectory = project.galleryDirectory ?? project.slug;
  const screenshots = getProjectScreenshots(sourceDirectory);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.description,
    url: `${SITE_URL}/projects/${project.slug}`,
    creator: { "@type": "Person", name: SITE.name, url: SITE_URL },
    keywords: project.techStack.join(", "),
  };

  return (
    <>
      <Navbar />
      <ProjectCaseStudy
        project={project}
        screenshots={screenshots}
        sourceDirectory={sourceDirectory}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <Footer />
    </>
  );
}
