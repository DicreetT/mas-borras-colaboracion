"use client";

import { Check, Circle } from "lucide-react";
import type { CommunityProject, Milestone } from "@/domain/community/types";
import { LevitationProgress } from "@/components/progress/levitation-progress";
import { getProjectMilestones, ParticipationButton, useDemo } from "./demo-state";

export function ProjectProgressPanel({ project }: { project: CommunityProject }) {
  const { state } = useDemo();
  const milestones: Milestone[] = getProjectMilestones(project.slug, project.milestones, state).map((milestone) => ({
    ...milestone,
    completed: milestone.completed || state.completedMilestones.includes(`${project.slug}:${milestone.id}`),
  }));

  return (
    <section className="c-panel project-progress-detail project-progress-top">
      <div className="project-progress-top-grid">
        <div>
          <p className="eyebrow">EL CAMINO RECORRIDO</p>
          <h2>Cada hito cuenta</h2>
          <ul className="milestone-list">
            {milestones.map((milestone) => (
              <li key={milestone.id}>
                {milestone.completed ? <Check size={18} aria-hidden="true" /> : <Circle size={16} aria-hidden="true" />}
                <span>{milestone.title}<small>{milestone.completed ? "Completado" : "Pendiente"}</small></span>
              </li>
            ))}
          </ul>
        </div>
        <LevitationProgress compact title={project.title} milestones={milestones} />
      </div>
      {project.open ? (
        <ParticipationButton bucket="projects" id={project.slug} label="Quiero participar en el proyecto" activeLabel="Dejar de participar" />
      ) : <p>Este proyecto de ejemplo está completado.</p>}
      <p className="fine-print">El monje avanza con cada paso que el equipo da por finalizado.</p>
    </section>
  );
}
