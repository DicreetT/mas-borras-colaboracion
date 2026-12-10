"use client";
import { useState, type CSSProperties, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { projects, teams } from "@/data/community/demo";
import { getProjectMilestones, useDemo } from "./demo-state";
export function ProposalForm({
  initialTeam,
  projectSlug,
  projectTitle,
  stepId,
  stepTitle,
}: {
  initialTeam: string;
  projectSlug?: string;
  projectTitle?: string;
  stepId?: string;
  stepTitle?: string;
}) {
  const { propose, addEvent, addDateRequest, state } = useDemo();
  const isStepIdea = Boolean(projectSlug && projectTitle && stepId && stepTitle);
  const isGuest = state.session?.kind === "guest";
  const stepClosed = Boolean(
    isStepIdea && projectSlug && stepId && (
      !getProjectMilestones(projectSlug, projects.find((project) => project.slug === projectSlug)?.milestones ?? [], state).some((milestone) => milestone.id === stepId) ||
      state.completedMilestones.includes(`${projectSlug}:${stepId}`) ||
      getProjectMilestones(projectSlug, projects.find((project) => project.slug === projectSlug)?.milestones ?? [], state).find((milestone) => milestone.id === stepId)?.completed
    ),
  );
  const [selectedTeam, setSelectedTeam] = useState(initialTeam);
  const [selectedColor, setSelectedColor] = useState(
    teams.find((team) => team.slug === initialTeam)?.projectPalette[0] ?? "#81986d",
  );
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [milestones, setMilestones] = useState([""]);
  const [milestoneDescriptions, setMilestoneDescriptions] = useState([""]);
  const [milestoneDates, setMilestoneDates] = useState([""]);
  const [physical, setPhysical] = useState(false);
  if (isGuest) {
    return (
      <section className="c-panel access-required-panel">
        <p className="eyebrow">PARTICIPACIÓN</p>
        <h2>Crea tu inscripción para proponer</h2>
        <p>Como invitada puedes explorar la comunidad. Para aportar ideas y participar en los foros necesitas una inscripción local.</p>
        <Link className="c-button" href="/ingreso">Crear mi inscripción</Link>
      </section>
    );
  }
  if (stepClosed) {
    return (
      <section className="c-panel access-required-panel">
        <p className="eyebrow">PASO CERRADO</p>
        <h2>Este paso ya no admite nuevas ideas</h2>
        <p>La cabeza del equipo lo marcó como finalizado. Puedes consultar el foro y su resumen, pero ya no se pueden añadir propuestas.</p>
        <Link className="c-button" href={`/proyectos/${encodeURIComponent(projectSlug!)}/pasos/${encodeURIComponent(stepId!)}`}>Volver al foro del paso</Link>
      </section>
    );
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const read = (key: string) => String(data.get(key) ?? "").trim();
    if (["title", "description", "purpose", "team"].some((key) => !read(key))) {
      setError(
        "Completa el título, qué quieres hacer, para qué y el equipo relacionado.",
      );
      return;
    }
    const proposalId = crypto.randomUUID();
    const proposalDate = read("date");
    if (physical && !proposalDate) {
      setError("Para proponer una fase presencial, indica una fecha orientativa.");
      return;
    }
    const milestonePairs = milestones
      .map((milestone, index) => ({ title: milestone.trim(), description: milestoneDescriptions[index]?.trim() ?? "", date: milestoneDates[index]?.trim() ?? "" }))
      .filter((milestone) => milestone.title);
    const proposal = {
        id: proposalId,
        title: read("title"),
        description: read("description"),
        purpose: read("purpose"),
        team: read("team"),
        resources: read("resources"),
        project: projectSlug,
        stepId,
        author: state.session?.name ?? "Tú",
        votes: 0,
        visualColor: isStepIdea ? undefined : selectedColor,
        status: "pending" as const,
        milestones: milestonePairs.map((milestone) => milestone.title),
        milestoneDescriptions: milestonePairs.map((milestone) => milestone.description),
        milestoneDates: milestonePairs.map((milestone) => milestone.date),
        date: proposalDate || undefined,
        physical: physical
          ? {
              requiresStay: true,
              toolsAtMas: read("toolsAtMas"),
              toolsNeeded: read("toolsNeeded"),
              materialsNote: read("materialsNote"),
            }
          : undefined,
      };
    if (!propose(proposal)) return;
    const makeEvent = (id: string, title: string, date: string, source: "proposal" | "milestone" | "physical-proposal", dateRequestId: string) => {
      const start = new Date(`${date}T12:00:00`).toISOString();
      const end = new Date(`${date}T13:00:00`).toISOString();
      addEvent({
        id,
        title,
        description: source === "proposal" ? "Fecha orientativa de una propuesta local." : "Hito fechado dentro de una propuesta local.",
        team: proposal.team,
        project: proposal.project,
        proposalId: proposal.id,
        dateRequestId,
        start,
        end,
        location: "Por confirmar con coordinación",
        source,
        approvalStatus: "pending",
      });
    };
    const requestStatus = isStepIdea ? "pending-head" as const : "pending-admin" as const;
    const requestSource = isStepIdea ? "idea" as const : "project" as const;
    const addRequest = (id: string, title: string, date: string) => addDateRequest({
      id,
      proposalId: proposal.id,
      title,
      date,
      team: proposal.team,
      project: proposal.project,
      stepId: proposal.stepId,
      source: requestSource,
      status: requestStatus,
      author: proposal.author ?? "Tú",
    });
    if (proposalDate) {
      const requestId = `date-${proposalId}`;
      addRequest(requestId, proposal.title, proposalDate);
      makeEvent(
        `${physical ? "physical" : "proposal"}-${proposalId}`,
        physical ? `Fase presencial: ${proposal.title}` : `Propuesta: ${proposal.title}`,
        proposalDate,
        physical ? "physical-proposal" : "proposal",
        requestId,
      );
    }
    proposal.milestones?.forEach((milestone, index) => {
      const date = proposal.milestoneDates?.[index];
      if (date && milestone) {
        const requestId = `date-${proposalId}-milestone-${index}`;
        addRequest(requestId, `Hito: ${milestone}`, date);
        makeEvent(`milestone-${proposalId}-${index}`, `Hito: ${milestone}`, date, "milestone", requestId);
      }
    });
    setSaved(true);
  }
  if (saved)
    return (
      <section className="c-panel success-panel" role="status">
        <CheckCircle2 size={44} strokeWidth={1.3} aria-hidden="true" />
        <h2>{isStepIdea ? "Tu idea ya está en el foro" : "Tu propuesta ya tiene un lugar"}</h2>
        <p>
          Hemos guardado la propuesta en este navegador. Quedará pendiente de revisión; si la aceptan, sus fechas pasarán al calendario general.
        </p>
        {isStepIdea ? (
          <Link className="c-button" href={`/proyectos/${encodeURIComponent(projectSlug!)}/pasos/${encodeURIComponent(stepId!)}`}>
            Volver al foro del paso
          </Link>
        ) : (
          <>
            <Link className="c-button" href="/mi-espacio">
              Ver mi propuesta en Mi espacio
            </Link>
            <Link className="text-link" href="/proyectos">
              Volver a los proyectos
            </Link>
          </>
        )}
      </section>
    );
  return (
    <form className="c-panel proposal-form" onSubmit={submit}>
      <p className="gentle-note">
        Demostración: guardarás un borrador local. Presentar una idea no supone
        un compromiso económico ni operativo por parte del Mas.
      </p>
      {projectTitle && stepTitle ? (
        <div className="proposal-context">
          <strong>Paso relacionado</strong>
          <span>{projectTitle} · {stepTitle}</span>
        </div>
      ) : null}
      <label>
        Un título para tu idea
        <input
          name="title"
          required
          maxLength={120}
          placeholder="Por ejemplo, una mañana de lecturas en el jardín"
        />
      </label>
      <label>
        ¿Qué te gustaría hacer?
        <textarea name="description" required rows={4} maxLength={2000} />
      </label>
      <label>
        ¿Para qué? ¿Qué podría aportar?
        <textarea name="purpose" required rows={3} maxLength={1500} />
      </label>
      {projectTitle && stepTitle ? (
        <input type="hidden" name="team" value={initialTeam} />
      ) : (
        <label>
          Equipo relacionado
          <select name="team" required value={selectedTeam} onChange={(event) => {
            const nextTeam = event.target.value;
            setSelectedTeam(nextTeam);
            const nextPalette = teams.find((team) => team.slug === nextTeam)?.projectPalette;
            if (nextPalette?.[0]) setSelectedColor(nextPalette[0]);
          }}>
            <option value="">Elige el equipo más cercano a tu idea</option>
            {teams.map((team) => (
              <option key={team.slug} value={team.slug}>
                {team.name}
              </option>
            ))}
          </select>
        </label>
      )}
      {!isStepIdea ? (
        <fieldset className="project-color-picker">
          <legend>Color del proyecto</legend>
          <p className="field-help">Elige un tono de la gama del equipo. El proyecto usará este color en su loto.</p>
          <div className="project-color-options" role="radiogroup" aria-label="Color del proyecto">
            {(teams.find((team) => team.slug === selectedTeam)?.projectPalette ?? ["#81986d", "#9bb083", "#b8c99f"]).map((color) => (
              <label key={color} className={selectedColor === color ? "selected" : ""} style={{ "--project-color": color } as CSSProperties}>
                <input type="radio" name="visualColor" value={color} checked={selectedColor === color} onChange={() => setSelectedColor(color)} />
                <span aria-hidden="true" />
                <b>{selectedColor === color ? "Elegido" : ""}</b>
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}
      <label>
        Recursos necesarios <span className="optional">(opcional)</span>
        <textarea
          name="resources"
          rows={2}
          maxLength={1000}
          placeholder="Si aún no lo sabes, puedes dejarlo en blanco."
        />
      </label>
      <label>
        Fecha prevista <span className="optional">{physical ? "(necesaria si incluye fase presencial)" : "(opcional)"}</span>
        <input name="date" type="date" />
        <span className="field-help">Si la indicas, quedará pendiente de aprobación y solo aparecerá en el calendario cuando la acepten.</span>
      </label>
      {!isStepIdea ? <fieldset className="milestone-editor">
        <legend>Plan inicial <span className="optional">(opcional)</span></legend>
        <p>Define los pasos que imaginas ahora. Podrás añadir, quitar y cambiar títulos cuando la idea avance.</p>
        {milestones.map((milestone, index) => (
          <div className="milestone-input" key={index}>
            <label htmlFor={`proposal-milestone-${index}`}>Paso {index + 1}</label>
            <input
              id={`proposal-milestone-${index}`}
              value={milestone}
              maxLength={140}
              placeholder="Por ejemplo, recorrer los caminos"
              onChange={(event) => setMilestones((current) => current.map((item, itemIndex) => itemIndex === index ? event.target.value : item))}
            />
            <label htmlFor={`proposal-milestone-description-${index}`}>Qué busca este paso <span className="optional">(opcional)</span></label>
            <textarea
              id={`proposal-milestone-description-${index}`}
              value={milestoneDescriptions[index] ?? ""}
              rows={2}
              maxLength={400}
              placeholder="Explica brevemente qué tiene que conseguir este paso"
              onChange={(event) => setMilestoneDescriptions((current) => current.map((item, itemIndex) => itemIndex === index ? event.target.value : item))}
            />
            <label htmlFor={`proposal-milestone-date-${index}`}>Fecha del paso <span className="optional">(opcional)</span></label>
            <input
              id={`proposal-milestone-date-${index}`}
              type="date"
              value={milestoneDates[index] ?? ""}
              onChange={(event) => setMilestoneDates((current) => current.map((item, itemIndex) => itemIndex === index ? event.target.value : item))}
            />
            {milestones.length > 1 ? (
              <button className="c-button plain" type="button" onClick={() => { setMilestones((current) => current.filter((_, itemIndex) => itemIndex !== index)); setMilestoneDescriptions((current) => current.filter((_, itemIndex) => itemIndex !== index)); setMilestoneDates((current) => current.filter((_, itemIndex) => itemIndex !== index)); }}>
                Quitar
              </button>
            ) : null}
          </div>
        ))}
        {milestones.length < 12 ? (
          <button className="c-button secondary" type="button" onClick={() => { setMilestones((current) => [...current, ""]); setMilestoneDescriptions((current) => [...current, ""]); setMilestoneDates((current) => [...current, ""]); }}>
            Añadir otro paso
          </button>
        ) : null}
      </fieldset> : null}
      <fieldset className="physical-proposal">
        <legend>¿Necesita una visita al Mas? <span className="optional">(opcional)</span></legend>
        <label className="checkbox-row">
          <input type="checkbox" checked={physical} onChange={(event) => setPhysical(event.target.checked)} />
          <span>Esta idea incluye una acción presencial</span>
        </label>
        {physical ? (
          <>
            <p className="field-help">El Mas debe poder prestar las herramientas esenciales. La estancia y cualquier ajuste por aportar material se acuerdan después con coordinación.</p>
            <label>Herramientas disponibles en el Mas <span className="optional">(opcional)</span><textarea name="toolsAtMas" rows={2} placeholder="Por ejemplo, pulidora y herramientas de mano" /></label>
            <label>Herramientas o materiales por conseguir <span className="optional">(opcional)</span><textarea name="toolsNeeded" rows={2} placeholder="Por ejemplo, señalética, semillas o lijadora" /></label>
            <label>Notas sobre materiales <span className="optional">(opcional)</span><textarea name="materialsNote" rows={2} placeholder="Qué podría traer la comunidad o qué hay que acordar" /></label>
          </>
        ) : null}
      </fieldset>
      {error ? <p role="alert">{error}</p> : null}
      <button className="c-button" type="submit">
        {isStepIdea ? "Guardar idea" : "Guardar propuesta de ejemplo"}
      </button>
    </form>
  );
}
