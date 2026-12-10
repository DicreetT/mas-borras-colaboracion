import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Heart, UsersRound } from "lucide-react";
import type { ReactNode } from "react";
import type { CSSProperties } from "react";
import type {
  CommunityEvent,
  CommunityImprovement,
  CommunityProject,
  Team,
} from "@/domain/community/types";
import { eventDate, teams } from "@/data/community/demo";
import { Lotus, TeamIcon } from "./icons";
import { ImprovementIcon } from "./icons";
import { SaveProject } from "./save-project";
import { financialProgress } from "@/domain/community/progress";
import { LevitationProgress } from "@/components/progress/levitation-progress";
export function PageIntro({
  eyebrow,
  title,
  children,
  action,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="page-intro">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {children ? <div className="intro-copy">{children}</div> : null}
      </div>
      {action}
    </div>
  );
}
export function TeamCard({ team }: { team: Team }) {
  return (
    <Link href={`/equipos/${team.slug}`} className={`team-card ${team.tone}`}>
      <Image
        src={team.image}
        alt=""
        fill
        sizes="(max-width: 600px) 50vw, 250px"
      />
      <div className="team-card-shade" />
      <div className="team-card-copy">
        <TeamIcon name={team.icon} />
        <h3>{team.name}</h3>
        <p>{team.summary}</p>
      </div>
      <span className="team-card-link">
        Conocer el equipo <span aria-hidden="true">+</span>
      </span>
    </Link>
  );
}
export function Status({ status }: { status: CommunityProject["status"] }) {
  return (
    <span
      className={`project-status ${status === "Propuesta" ? "proposal" : status === "Completado" ? "completed" : "running"}`}
    >
      {status}
    </span>
  );
}
export function TeamNames({ slugs }: { slugs: string[] }) {
  return (
    <span className="team-names">
      <UsersRound size={17} aria-hidden="true" />
      {slugs
        .map((slug) => teams.find((team) => team.slug === slug)?.name)
        .join(" · ")}
    </span>
  );
}
export function ProjectCard({ project }: { project: CommunityProject }) {
  const projectColor = project.visualColor ?? "#81986d";
  return (
    <article className="community-project">
      <Link
        href={`/proyectos/${project.slug}`}
        className="project-image"
        aria-label={`Ver proyecto: ${project.title}`}
        style={{ "--project-color": projectColor } as CSSProperties}
      >
        <Lotus className="project-mark" />
        <span className="project-mark-caption">Proyecto del Mas</span>
      </Link>
      <div className="project-copy">
        <div className="project-title-line">
          <h3>
            <Link href={`/proyectos/${project.slug}`}>{project.title}</Link>
          </h3>
          <Status status={project.status} />
        </div>
        <p>{project.summary}</p>
        {project.physical?.requiresStay ? (
          <span className="physical-badge">Presencial · estancia orientativa</span>
        ) : null}
        <div className="project-meta">
          <TeamNames slugs={project.teams} />
          <span>
            <CalendarDays size={16} aria-hidden="true" />
            {project.date}
          </span>
        </div>
        <Link
          className="text-link project-detail-link"
          href={`/proyectos/${project.slug}`}
        >
          Ver proyecto
        </Link>
      </div>
      <SaveProject slug={project.slug} />
    </article>
  );
}
const euro = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});
export function ImprovementCard({
  improvement,
  compact = false,
}: {
  improvement: CommunityImprovement;
  compact?: boolean;
}) {
  const progress = financialProgress(
    improvement.targetCents,
    improvement.coveredCents,
  );
  return (
    <article className={`improvement-card ${compact ? "compact" : ""}`}>
      <div className="improvement-icon">
        <ImprovementIcon name={improvement.icon} />
      </div>
      <div className="improvement-copy">
        <div className="improvement-title-line">
          <h3>
            <Link href={`/mejoras/${improvement.slug}`}>{improvement.title}</Link>
          </h3>
          <span>{improvement.targetCents === null ? "Por definir" : euro.format(improvement.targetCents / 100)}</span>
        </div>
        <p>{improvement.location}</p>
        <div className="improvement-bar" aria-hidden="true">
          <span style={{ width: `${progress.percent ?? 0}%` }} />
        </div>
        <div className="improvement-meta">
          <span>
            {progress.percent === null
              ? "Importe por concretar"
              : `${progress.percent} % · ${euro.format(progress.coveredCents / 100)} cubierto`}
          </span>
          {progress.remainingCents !== null ? (
            <span>{euro.format(progress.remainingCents / 100)} por completar</span>
          ) : null}
        </div>
      </div>
      {compact ? (
        <LevitationProgress
          compact
          title={improvement.title}
          milestones={[]}
          percentOverride={progress.percent}
          detailLabel={progress.percent === null ? "Por definir" : "avance económico"}
        />
      ) : null}
    </article>
  );
}
export function EventCard({ event }: { event: CommunityEvent }) {
  const date = new Date(event.start);
  const month = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Europe/Madrid",
    year: "numeric",
    month: "2-digit",
  }).format(date);
  return (
    <Link className="event-card" href={`/calendario?mes=${month}#${event.id}`}>
      <div className="event-date">
        <strong>
          {new Intl.DateTimeFormat("es-ES", {
            day: "numeric",
            timeZone: "Europe/Madrid",
          }).format(date)}
        </strong>
        <span>
          {new Intl.DateTimeFormat("es-ES", {
            month: "short",
            timeZone: "Europe/Madrid",
          })
            .format(date)
            .replace(".", "")}
        </span>
      </div>
      <div>
        <h3>{event.title}</h3>
        <p>{eventDate(event)}</p>
        <span>{event.location}</span>
      </div>
    </Link>
  );
}
export function EmptyState({ children }: { children: ReactNode }) {
  return (
    <div className="community-empty">
      <Heart size={28} strokeWidth={1.4} aria-hidden="true" />
      <p>{children}</p>
    </div>
  );
}
