import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { SiteFooter } from "@/components/layout/site-footer"
import { SiteHeader } from "@/components/layout/site-header"
import { ProjectDetailView } from "@/components/sections/project-detail-view"
import {
  getAdjacentProjects,
  getProjectBySlug,
  PROJECTS,
} from "@/data/projects"
import { SITE } from "@/data/site"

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
    return { title: `Project Not Found — ${SITE.name}` }
  }

  return {
    title: `${project.title} — ${SITE.name}`,
    description: project.summary,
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

  const { prev, next } = getAdjacentProjects(slug)

  return (
    <div className="flex min-h-svh flex-col">
      <SiteHeader />
      <main id="main-content" className="flex-1 overflow-x-clip">
        <ProjectDetailView project={project} prev={prev} next={next} />
      </main>
      <SiteFooter />
    </div>
  )
}
