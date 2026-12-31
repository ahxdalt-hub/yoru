import type { ComponentType } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AbibasCase } from "@/components/case/AbibasCase";
import { CaelmontCase } from "@/components/case/CaelmontCase";
import { ClientFlowCase } from "@/components/case/ClientFlowCase";
import { FoveaCase } from "@/components/case/FoveaCase";
import { ProsventaCase } from "@/components/case/ProsventaCase";
import {
  getAdjacentProjects,
  getProject,
  projects,
  type Project,
} from "@/data/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

const caseViews: Record<
  string,
  ComponentType<{ project: Project; previous: Project; next: Project }>
> = {
  caelmont: CaelmontCase,
  clientflow: ClientFlowCase,
  abibas: AbibasCase,
  prosventa: ProsventaCase,
  fovea: FoveaCase,
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: `${project.name} — ${project.discipline}`,
    description: project.summary,
    openGraph: {
      title: `${project.name} — ${project.discipline}`,
      description: project.summary,
      images: [{ url: project.preview }],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  const CaseView = caseViews[slug];
  if (!project || !CaseView) notFound();

  const { previous, next } = getAdjacentProjects(slug);

  return <CaseView project={project} previous={previous} next={next} />;
}
