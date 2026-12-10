import { notFound } from "next/navigation";
import { projects, tasks } from "@/data/community/demo";
import { TaskCollaborationRoom } from "@/components/community/task-collaboration-room";

export const dynamic = "force-dynamic";

export default async function CollaborationRoomPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const task = tasks.find((item) => item.id === id);
  if (!task) notFound();
  const project = projects.find((item) => item.slug === task.project);
  return <TaskCollaborationRoom task={task} projectTitle={project?.title ?? "Proyecto compartido"} />;
}
