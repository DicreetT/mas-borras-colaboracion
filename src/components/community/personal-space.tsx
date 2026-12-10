"use client";
import { useState } from "react";
import { CheckCircle2, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { events, projects, tasks, teams } from "@/data/community/demo";
import { getProjectMilestones, useDemo, ParticipationButton, ResetDemo } from "./demo-state";
import type { Milestone } from "@/domain/community/types";
import { EmptyState, EventCard, ProjectCard } from "./shared";
import { TaskCard } from "./task-card";
import { AccessPortal } from "./access-portal";

const people = [
  { id: "hermana", name: "Tu hermana · ejemplo", team: "Todos los equipos", teamSlug: undefined },
  { id: "jorge", name: "Jorge · ejemplo", team: "Todos los equipos", teamSlug: undefined },
  { id: "clara", name: "Clara · ejemplo", team: "Filosofía", teamSlug: "filosofia" },
  { id: "joan", name: "Joan · ejemplo", team: "Apoyo físico", teamSlug: "apoyo-fisico" },
];

function formatRequestDate(value: string) {
  const date = new Date(`${value}T12:00:00`);
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat("es-ES", { dateStyle: "medium" }).format(date);
}

function DemoRoleManager() {
  const { state, setRole, removeRole } = useDemo();
  const [selectedPersonId, setSelectedPersonId] = useState(people[0].id);
  const [selectedTeams, setSelectedTeams] = useState<string[]>(() => {
    const assignment = state.roleAssignments.find((role) => role.personId === people[0].id);
    return assignment?.teams?.length ? assignment.teams : assignment?.team ? [assignment.team] : [];
  });
  const selectedPerson = people.find((person) => person.id === selectedPersonId) ?? people[0];
  const current = state.roleAssignments.find((role) => role.personId === selectedPerson.id);
  if (state.session?.kind !== "admin") return null;
  function saveCoordinatorTeams(nextTeams: string[]) {
    setSelectedTeams(nextTeams);
    setRole({
      personId: selectedPerson.id,
      personName: selectedPerson.name,
      role: "coordinator",
      team: nextTeams[0],
      teams: nextTeams,
    });
  }
  return (
    <section className="detail-section role-manager">
      <div className="section-toolbar">
        <div>
          <p className="eyebrow">VISTA ADMINISTRADORA · DEMO</p>
          <h2>Asignar responsabilidades</h2>
        </div>
        <span className="demo-chip">Sin permisos reales todavía</span>
      </div>
      <p>
        Selecciona a cualquier participante inscrito y asígnale una responsabilidad.
      </p>
      <div className="role-assignment-line">
        <label>
          Participante
          <select
            value={selectedPerson.id}
            onChange={(event) => {
              const nextPersonId = event.target.value;
              const nextAssignment = state.roleAssignments.find((role) => role.personId === nextPersonId);
              setSelectedPersonId(nextPersonId);
              setSelectedTeams(nextAssignment?.teams?.length ? nextAssignment.teams : nextAssignment?.team ? [nextAssignment.team] : []);
            }}
          >
            {people.map((person) => <option value={person.id} key={person.id}>{person.name}</option>)}
          </select>
        </label>
        {current?.role === "coordinator" ? (
          <label>
            Equipos que coordina
            <select
              multiple
              size={Math.min(teams.length, 5)}
              value={selectedTeams}
              onChange={(event) => saveCoordinatorTeams(Array.from(event.target.selectedOptions, (option) => option.value))}
            >
              {teams.map((team) => <option value={team.slug} key={team.slug}>{team.name}</option>)}
            </select>
            <span className="field-help">Puede coordinar uno o varios equipos.</span>
          </label>
        ) : null}
        <label>
          Responsabilidad
          <select
            value={current?.role ?? "none"}
            onChange={(event) => {
              if (event.target.value === "none") {
                if (current) removeRole(current.personId);
                return;
              }
              if (event.target.value === "coordinator") {
                const nextTeams = selectedTeams.length
                  ? selectedTeams
                  : selectedPerson.teamSlug
                    ? [selectedPerson.teamSlug]
                    : [];
                saveCoordinatorTeams(nextTeams);
                return;
              }
              setRole({
                personId: selectedPerson.id,
                personName: selectedPerson.name,
                role: event.target.value as "admin" | "coordinator",
              });
            }}
          >
            <option value="none">Sin asignar</option>
            <option value="coordinator">Cabeza de equipo</option>
            <option value="admin">Administradora general</option>
          </select>
        </label>
        {current ? <span className="role-status">{current.role === "admin" ? "Aprueba proyectos y fechas presenciales" : "Acompaña proyectos e ideas del equipo"}</span> : null}
      </div>
    </section>
  );
}

function DemoViewSelector() {
  const { state, signIn } = useDemo();
  const current = state.session?.kind === "admin"
    ? "admin"
    : state.session?.kind === "guest"
      ? "guest"
      : state.session?.role === "coordinator"
        ? "coordinator"
        : state.session
          ? "member"
          : "guest";
  const views = [
    { id: "guest", label: "Invitada", description: "Explora equipos, proyectos y calendario sin guardar participaciones ni enviar propuestas.", session: { kind: "guest" as const, name: "Invitada", role: "member" as const } },
    { id: "member", label: "Participante", description: "Puede unirse a equipos, participar en proyectos, guardar encuentros y aportar ideas en los foros.", session: { kind: "member" as const, name: "Amiga del Mas", role: "member" as const } },
    { id: "coordinator", label: "Cabeza de equipo", description: "Acompaña uno o varios equipos, sigue sus proyectos, modera sus ideas y puede dar por finalizados sus pasos.", session: { kind: "member" as const, name: "Cabeza de equipo", role: "coordinator" as const, team: "filosofia", teams: ["filosofia", "economia"] } },
    { id: "admin", label: "Administradora", description: "Gestiona equipos, revisa propuestas y coordina las decisiones generales.", session: { kind: "admin" as const, name: "admin", role: "admin" as const } },
  ];
  const selectedView = views.find((view) => view.id === current) ?? views[0];
  return (
    <section className="c-panel demo-view-selector">
      <div>
        <p className="eyebrow">VISTA DE DEMOSTRACIÓN</p>
        <h2>¿Quién está mirando?</h2>
        <p>Selecciona un perfil para enseñar cómo cambia Mi espacio según la responsabilidad.</p>
      </div>
      <div className="demo-view-options" role="radiogroup" aria-label="Perfil de demostración">
        {views.map((view) => (
          <button key={view.id} type="button" className={current === view.id ? "selected" : ""} onClick={() => signIn(view.session)}>
            {view.label}
          </button>
        ))}
      </div>
      <p className="demo-view-description"><strong>{selectedView.label}:</strong> {selectedView.description}</p>
    </section>
  );
}

function AdminWorkspace() {
  const { state, reviewProposal, reviewDateRequest } = useDemo();
  const [teamDraft, setTeamDraft] = useState("");
  const [customTeams, setCustomTeams] = useState<string[]>([]);
  const [removedTeams, setRemovedTeams] = useState<string[]>([]);
  const manageableTeams = teams.filter((team) => !removedTeams.includes(team.slug));
  const pendingProjects = state.proposals.filter((proposal) => !proposal.project && (proposal.status ?? "pending") === "pending");
  const pendingDateRequests = state.dateRequests.filter((request) => request.status === "pending-admin");
  return (
    <section className="detail-section admin-workspace">
      <div className="section-toolbar">
        <div><p className="eyebrow">VISTA ADMINISTRADORA · DEMO</p><h2>Administrar la comunidad</h2></div>
        <span className="demo-chip">Solo demostración local</span>
      </div>
      <div className="admin-workspace-grid">
        <section className="c-panel">
          <div className="section-toolbar"><h3>Mis equipos</h3><span className="fine-print">{manageableTeams.length + customTeams.length}</span></div>
          <div className="admin-team-list">
            {manageableTeams.map((team) => <div className="admin-team-row" key={team.slug}><span>{team.name}</span><button type="button" className="icon-button" aria-label={`Eliminar ${team.name}`} onClick={() => setRemovedTeams((current) => [...current, team.slug])}><Trash2 size={16} aria-hidden="true" /></button></div>)}
            {customTeams.map((team) => <div className="admin-team-row" key={team}><span>{team}</span><button type="button" className="icon-button" aria-label={`Eliminar ${team}`} onClick={() => setCustomTeams((current) => current.filter((item) => item !== team))}><Trash2 size={16} aria-hidden="true" /></button></div>)}
          </div>
          <form className="admin-add-team" onSubmit={(event) => { event.preventDefault(); const name = teamDraft.trim(); if (!name) return; setCustomTeams((current) => [...current, name]); setTeamDraft(""); }}>
            <input value={teamDraft} onChange={(event) => setTeamDraft(event.target.value)} placeholder="Nombre del nuevo equipo" aria-label="Nombre del nuevo equipo" />
            <button type="submit" className="c-button secondary"><Plus size={16} aria-hidden="true" /> Crear equipo</button>
          </form>
        </section>
        <section className="c-panel">
          <div className="section-toolbar"><h3>Mis proyectos</h3><span className="fine-print">{projects.length}</span></div>
          <div className="admin-project-list">
            {projects.map((project) => <Link className="admin-project-row" href={`/proyectos/${project.slug}`} key={project.slug}><span><strong>{project.title}</strong><small>{project.status}</small></span><span className="text-link">Abrir →</span></Link>)}
          </div>
          <div className="section-toolbar admin-proposals-heading"><h3>Propuestas de proyectos</h3><span className="fine-print">{pendingProjects.length} pendientes</span></div>
          {pendingProjects.length ? pendingProjects.map((proposal) => <article className="admin-proposal-row" key={proposal.id}><strong>{proposal.title}</strong><p>{proposal.description}</p><div><button type="button" className="c-button" onClick={() => reviewProposal(proposal.id, "accepted")}><CheckCircle2 size={16} aria-hidden="true" /> Dar visto bueno</button><button type="button" className="c-button plain" onClick={() => reviewProposal(proposal.id, "rejected")}>No aprobar</button></div></article>) : <p>Aquí aparecerán las propuestas de los equipos para confirmarlas antes de publicarlas.</p>}
          <div className="section-toolbar admin-proposals-heading"><h3>Solicitudes de fecha</h3><span className="fine-print">{pendingDateRequests.length} pendientes</span></div>
          <p className="field-help">Aquí llegan las fechas de proyectos y las ideas que ya aprobó la cabeza de su equipo. Al aprobarlas, se publican en el calendario general.</p>
          {pendingDateRequests.length ? pendingDateRequests.map((request) => <article className="admin-proposal-row date-request-row" key={request.id}>
            <strong>{request.title}</strong>
            <p>{formatRequestDate(request.date)} · {request.source === "idea" ? "Idea de un paso" : "Propuesta de proyecto"} · {request.author}</p>
            <div><button type="button" className="c-button" onClick={() => reviewDateRequest(request.id, "accepted")}><CheckCircle2 size={16} aria-hidden="true" /> Aprobar fecha</button><button type="button" className="c-button plain" onClick={() => reviewDateRequest(request.id, "rejected")}>Rechazar</button></div>
          </article>) : <p>No hay solicitudes de fecha pendientes.</p>}
        </section>
      </div>
    </section>
  );
}

function CoordinatorWorkspace({ adminMode = false }: { adminMode?: boolean }) {
  const { state, completeMilestone, reviewProposal, updateMilestones, reviewDateRequest } = useDemo();
  const assignedTeamSlugs = adminMode
    ? teams.map((team) => team.slug)
    : state.session?.teams?.length
    ? state.session.teams
    : [state.session?.team ?? "filosofia"];
  const assignedTeams = teams.filter((team) => assignedTeamSlugs.includes(team.slug));
  const initialTeam = assignedTeams[0]?.slug ?? "filosofia";
  const [selectedTeamSlug, setSelectedTeamSlug] = useState(initialTeam);
  const projectsForTeam = projects.filter((project) => project.teams.includes(selectedTeamSlug) && project.open);
  const [selectedProjectSlug, setSelectedProjectSlug] = useState(projectsForTeam[0]?.slug ?? "");
  const selectedProject = projectsForTeam.find((project) => project.slug === selectedProjectSlug) ?? projectsForTeam[0];
  const selectedTeam = assignedTeams.find((team) => team.slug === selectedTeamSlug) ?? assignedTeams[0];
  const pendingDateRequests = state.dateRequests.filter((request) => request.status === "pending-head" && assignedTeamSlugs.includes(request.team));
  const [editingStepId, setEditingStepId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState("");
  const [editingDescription, setEditingDescription] = useState("");

  function selectTeam(slug: string) {
    setSelectedTeamSlug(slug);
    setSelectedProjectSlug(projects.find((project) => project.teams.includes(slug) && project.open)?.slug ?? "");
  }

  function startEditing(milestone: Milestone) {
    setEditingStepId(milestone.id);
    setEditingTitle(milestone.title);
    setEditingDescription(milestone.description ?? "");
  }

  function saveEditing() {
    if (!selectedProject || !editingStepId || !editingTitle.trim()) return;
    const milestones = getProjectMilestones(selectedProject.slug, selectedProject.milestones, state);
    updateMilestones(selectedProject.slug, milestones.map((milestone) => milestone.id === editingStepId
      ? { ...milestone, title: editingTitle.trim(), description: editingDescription.trim() || undefined }
      : milestone));
    setEditingStepId(null);
  }

  function deleteStep(stepId: string) {
    if (!selectedProject) return;
    const milestones = getProjectMilestones(selectedProject.slug, selectedProject.milestones, state);
    updateMilestones(selectedProject.slug, milestones.filter((milestone) => milestone.id !== stepId));
    if (editingStepId === stepId) setEditingStepId(null);
  }

  return (
    <section className="detail-section coordinator-workspace">
      <p className="eyebrow">{adminMode ? "VISTA ADMINISTRADORA · DEMO" : "VISTA DE CABEZA DE EQUIPO · DEMO"}</p>
      <h2>{adminMode ? "Gestionar equipos y proyectos" : "Mis equipos y sus proyectos"}</h2>
      <p>{adminMode ? "Puedes revisar y editar los pasos de cualquier proyecto publicado." : "Elige un equipo para revisar sus proyectos, sus pasos y las ideas ordenadas por apoyo."}</p>
      <div className="coordinator-filters">
        <label>
          Mis equipos
          <select value={selectedTeamSlug} onChange={(event) => selectTeam(event.target.value)}>
            {assignedTeams.map((team) => <option value={team.slug} key={team.slug}>{team.name}</option>)}
          </select>
        </label>
        <label>
          Mis proyectos
          <select value={selectedProject?.slug ?? ""} onChange={(event) => setSelectedProjectSlug(event.target.value)} disabled={!projectsForTeam.length}>
            {projectsForTeam.length ? projectsForTeam.map((project) => <option value={project.slug} key={project.slug}>{project.title}</option>) : <option value="">Sin proyectos activos</option>}
          </select>
        </label>
      </div>
      {selectedTeam ? (
        <div className="coordinator-team-summary">
          <strong>{selectedTeam.name}</strong>
          <span>Integrantes: {selectedTeam.members.join(", ")}</span>
        </div>
      ) : null}
      {!adminMode ? <section className="c-panel date-request-panel">
        <div className="section-toolbar"><h3>Solicitudes de fecha</h3><span className="fine-print">{pendingDateRequests.length} pendientes</span></div>
        <p className="field-help">Revisa las fechas que piden las ideas de tus equipos. Si las apruebas, pasan a administración para la confirmación final.</p>
        {pendingDateRequests.length ? <div className="date-request-list">{pendingDateRequests.map((request) => <article className="date-request-row" key={request.id}>
          <div><strong>{request.title}</strong><small>{formatRequestDate(request.date)} · {request.author}{request.stepId ? " · Idea de un paso" : ""}</small></div>
          <div><button className="c-button secondary" type="button" onClick={() => reviewDateRequest(request.id, "pending-admin")}>Pasar a administración</button><button className="text-link danger-link" type="button" onClick={() => reviewDateRequest(request.id, "rejected")}>Rechazar</button></div>
        </article>)}</div> : <p className="fine-print">No hay solicitudes de fecha pendientes.</p>}
      </section> : null}
      {selectedProject ? (
        <article className="coordinator-project-card coordinator-selected-project">
          <div className="coordinator-project-row">
            <span><strong>{selectedProject.title}</strong><small>{selectedProject.summary}</small></span>
            <Link className="text-link" href={`/proyectos/${selectedProject.slug}`}>Abrir proyecto →</Link>
          </div>
          <div className="coordinator-step-list">
            {getProjectMilestones(selectedProject.slug, selectedProject.milestones, state).map((milestone, index) => {
              const done = milestone.completed || state.completedMilestones.includes(`${selectedProject.slug}:${milestone.id}`);
              const ideas = state.proposals
                .filter((proposal) => proposal.project === selectedProject.slug && proposal.stepId === milestone.id && proposal.status !== "rejected")
                .sort((a, b) => (state.voteCounts[b.id] ?? 0) - (state.voteCounts[a.id] ?? 0));
              return (
                <section className={`coordinator-step ${done ? "done" : ""}`} key={milestone.id}>
                  <div className="coordinator-step-heading">
                    <div><span className="project-step-number">Paso {index + 1}</span><h3>{milestone.title}</h3></div>
                    <div className="coordinator-step-actions">
                      <button className={`coordinator-milestone ${done ? "done" : ""}`} type="button" disabled={done} onClick={() => completeMilestone(selectedProject.slug, milestone.id)}>
                        <span>{done ? "✓" : "○"}</span>{done ? "Paso finalizado" : "Dar por finalizado"}
                      </button>
                      <button className="text-link" type="button" onClick={() => startEditing(milestone)}>Editar</button>
                      <button className="text-link danger-link" type="button" onClick={() => deleteStep(milestone.id)}>Eliminar</button>
                    </div>
                  </div>
                  {editingStepId === milestone.id ? (
                    <div className="coordinator-step-editor">
                      <label>Título del paso<input value={editingTitle} onChange={(event) => setEditingTitle(event.target.value)} /></label>
                      <label>Descripción breve<textarea value={editingDescription} onChange={(event) => setEditingDescription(event.target.value)} rows={2} /></label>
                      <div><button className="c-button secondary" type="button" onClick={saveEditing}>Guardar cambios</button><button className="text-link" type="button" onClick={() => setEditingStepId(null)}>Cancelar</button></div>
                    </div>
                  ) : null}
                  {ideas.length ? (
                    <div className="coordinator-idea-list">
                      {ideas.map((idea) => {
                        const accepted = idea.status === "accepted";
                        return <article className="coordinator-idea-row" key={idea.id}>
                          <div><strong>{idea.title}</strong><small>{state.voteCounts[idea.id] ?? 0} apoyos · {idea.author ?? "Participante"} · {accepted ? "Aceptada" : "Pendiente de revisión"}</small></div>
                          {!accepted && !done ? <div className="coordinator-idea-actions"><button className="c-button secondary" type="button" onClick={() => reviewProposal(idea.id, "accepted")}>Aceptar</button><button className="text-link" type="button" onClick={() => reviewProposal(idea.id, "rejected")}>Rechazar</button></div> : null}
                        </article>;
                      })}
                    </div>
                  ) : <p className="fine-print">Todavía no hay ideas propuestas para este paso.</p>}
                  <Link className="text-link coordinator-forum-link" href={`/proyectos/${selectedProject.slug}/pasos/${milestone.id}`}>{done ? "Ver el foro cerrado" : "Abrir el foro del paso"} →</Link>
                </section>
              );
            })}
          </div>
        </article>
      ) : <p className="coordinator-empty">Este equipo todavía no tiene proyectos activos.</p>}
    </section>
  );
}
export function PersonalSpace() {
  const { state } = useDemo();
  const viewRole = state.session?.kind === "admin" ? "admin" : state.session?.role ?? (state.session ? "member" : "guest");
  const isAdmin = viewRole === "admin";
  const myTeams = isAdmin ? teams : teams.filter((team) => state.teams.includes(team.slug));
  const myProjects = isAdmin ? projects : projects.filter((project) => state.projects.includes(project.slug));
  const myTasks = tasks.filter((task) => state.tasks.includes(task.id));
  const myEvents = events.filter((event) => state.events.includes(event.id));
  const saved = projects.filter((project) =>
    state.saved.includes(project.slug),
  );
  if (state.session?.kind === "guest") {
    return (
      <div className="personal-space-page">
        <AccessPortal compact />
        <DemoViewSelector />
        <section className="c-panel access-required-panel personal-guest-gate">
          <p className="eyebrow">MI ESPACIO</p>
          <h2>Inscríbete para tener tu propio espacio</h2>
          <p>Al crear tu inscripción pasarás a ser participante y podrás ver tus equipos, proyectos, tareas, encuentros y propuestas.</p>
          <Link className="c-button" href="/ingreso">Crear mi inscripción</Link>
        </section>
        <ResetDemo />
      </div>
    );
  }
  return (
    <div className="personal-space-page">
      <AccessPortal compact />
      <DemoViewSelector />
      <DemoRoleManager />
      {isAdmin ? <AdminWorkspace /> : null}
      {viewRole === "coordinator" ? <CoordinatorWorkspace /> : null}
      {isAdmin ? <CoordinatorWorkspace adminMode /> : null}
      {!isAdmin ? <div className="personal-grid">
        <section className="c-panel">
          <h2>Mis equipos</h2>
          <div className="personal-scroll-list">
            {myTeams.length ? myTeams.map((team) => (
              <div className="personal-item" key={team.slug}>
                <h3><Link href={`/equipos/${team.slug}`}>{team.name}</Link></h3>
                {team.approval ? <p>Solicitud pendiente · simulación local</p> : <p>{isAdmin ? "Equipo disponible para la comunidad" : "Participación de ejemplo"}</p>}
                {!isAdmin ? <ParticipationButton bucket="teams" id={team.slug} label="Unirme al equipo" activeLabel={team.approval ? "Retirar solicitud" : "Salir del equipo"} /> : null}
              </div>
            )) : <EmptyState>Todavía no has elegido un equipo.<Link className="text-link" href="/equipos">Conocer los equipos</Link></EmptyState>}
          </div>
        </section>
        <section className="c-panel">
          <h2>Mis proyectos</h2>
          <div className="personal-scroll-list">
            {myProjects.length ? myProjects.map((project) => (
              <div className="personal-project" key={project.slug}>
                <ProjectCard project={project} />
                {!isAdmin ? <ParticipationButton bucket="projects" id={project.slug} label="Participar" activeLabel="Dejar de participar" /> : null}
              </div>
            )) : <EmptyState>Aún no participas en proyectos de ejemplo.<Link className="text-link" href="/proyectos">Explorar los proyectos</Link></EmptyState>}
          </div>
        </section>
      </div> : null}
      <section className="detail-section">
        <h2>Mis tareas y actividad</h2>
        {myTasks.length ? (
          <div className="task-grid">
            {myTasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        ) : (
          <EmptyState>
            Aquí aparecerán las ideas y acciones del foro en las que participes.
            <Link className="text-link" href="/colaborar">
              Ver cómo colaborar
            </Link>
          </EmptyState>
        )}
      </section>
      <section className="detail-section">
        <h2>Mis encuentros</h2>
        {myEvents.length ? (
          myEvents.map((event) => (
            <div className="personal-item" key={event.id}>
              <EventCard event={event} />
              <ParticipationButton
                bucket="events"
                id={event.id}
                label="Confirmar asistencia"
                activeLabel="Retirar mi asistencia"
              />
            </div>
          ))
        ) : (
          <EmptyState>
            Aún no has confirmado asistencia a ningún encuentro de ejemplo.
            <Link className="text-link" href="/calendario">
              Abrir el calendario
            </Link>
          </EmptyState>
        )}
      </section>
      <section className="detail-section">
        <h2>Proyectos que he guardado</h2>
        {saved.length ? (
          <div className="project-stack">
            {saved.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        ) : (
          <p>
            Pulsa el corazón de un proyecto para encontrarlo aquí más tarde.
          </p>
        )}
      </section>
      <section className="detail-section">
        <div className="section-toolbar">
          <h2>Mis propuestas</h2>
          <Link className="text-link" href="/propuestas/nueva">
            Compartir una idea
          </Link>
        </div>
        {state.proposals.length ? (
          state.proposals.map((proposal) => (
            <article key={proposal.id} className="c-panel">
              <p className="eyebrow">BORRADOR LOCAL · NO ENVIADO</p>
              <h3>{proposal.title}</h3>
              <p>{proposal.description}</p>
              <p>
                <strong>Para qué:</strong> {proposal.purpose}
              </p>
              <p>
                <strong>Equipo:</strong>{" "}
                {teams.find((team) => team.slug === proposal.team)?.name ??
                  "Por definir"}
              </p>
              {proposal.resources ? (
                <p>
                  <strong>Recursos:</strong> {proposal.resources}
                </p>
              ) : null}
              {proposal.milestones?.length ? (
                <div className="proposal-milestones">
                  <strong>Pasos iniciales:</strong>
                  <ol>{proposal.milestones.map((milestone) => <li key={milestone}>{milestone}</li>)}</ol>
                </div>
              ) : null}
            </article>
          ))
        ) : (
          <p>
            Una propuesta puede empezar con una pregunta. Aquí se guardarán tus
            ideas de ejemplo.
          </p>
        )}
      </section>
      <ResetDemo />
    </div>
  );
}
