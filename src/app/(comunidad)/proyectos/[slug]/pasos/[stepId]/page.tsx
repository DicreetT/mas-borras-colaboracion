import { notFound } from "next/navigation";
import { projects } from "@/data/community/demo";
import { StepForum } from "@/components/community/step-forum";

export const dynamic = "force-dynamic";

export default async function ProjectStepForumPage({
  params,
}: {
  params: Promise<{ slug: string; stepId: string }>;
}) {
  const { slug, stepId } = await params;
  const project = projects.find((item) => item.slug === slug);
  const milestone = project?.milestones.find((item) => item.id === stepId);
  if (!project || !milestone) notFound();
  return <StepForum project={project} milestone={milestone} />;
}
