import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { EditorialHeader } from "@/components/editorial/editorial-header"
import { LenisProvider } from "@/components/editorial/lenis-provider"
import { MagneticCursor } from "@/components/editorial/magnetic-cursor"
import { ProjectDetailView } from "@/components/sections/project-detail-view"
import {
  getAdjacentProjects,
  getProjectBySlug,
  PROJECTS,
} from "@/data/projects"

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    return { title: "Project Not Found" }
  }

  const ogTitle = `${project.title} — ${project.tagline}`

  return {
    title: project.title,
    description: project.summary,
    keywords: [
      project.title,
      project.role,
      project.category,
      ...project.techStack,
    ],
    alternates: {
      canonical: `/projects/${project.id}`,
    },
    openGraph: {
      type: "article",
      url: `/projects/${project.id}`,
      title: ogTitle,
      description: project.summary,
      images: [
        {
          url: project.coverImage,
          width: 1280,
          height: 800,
          alt: ogTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: project.summary,
      images: [project.coverImage],
    },
  }
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  const index = PROJECTS.findIndex((item) => item.id === slug)
  const { prev, next } = getAdjacentProjects(slug)

  return (
    <LenisProvider>
      <div className="relative flex min-h-svh flex-col bg-background text-foreground">
        <MagneticCursor />
        <EditorialHeader />
        <main id="main-content" className="flex-1 overflow-x-clip">
          <ProjectDetailView
            project={project}
            prev={prev}
            next={next}
            index={index === -1 ? 0 : index}
            total={PROJECTS.length}
          />
        </main>
      </div>
    </LenisProvider>
  )
}
