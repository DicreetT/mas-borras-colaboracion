import { HandHeart } from "lucide-react";
import type { CommunityTask } from "@/domain/community/types";
import { ParticipationButton } from "./demo-state";
import { StayOptions } from "./stay-options";
export function TaskCard({ task }: { task: CommunityTask }) {
  return (
    <article className="task-card">
      <div className="task-icon">
        <HandHeart size={25} strokeWidth={1.4} aria-hidden="true" />
      </div>
      <div>
        <h3>{task.title}</h3>
        <p>{task.description}</p>
        <p className="task-meta">
          {task.date} · Acompaña: {task.responsible}
        </p>
        {task.physical ? <StayOptions physical={task.physical} compact projectSlug={task.project} projectTitle={task.title} /> : null}
        <ParticipationButton
          bucket="tasks"
          id={task.id}
          label="Quiero colaborar"
          activeLabel="Ya no puedo participar"
          collaborationHref={`/colaborar/${task.id}`}
        />
      </div>
    </article>
  );
}
