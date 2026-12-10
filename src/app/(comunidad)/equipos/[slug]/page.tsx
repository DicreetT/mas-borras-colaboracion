export const dynamic = "force-dynamic";

import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  documents,
  projects,
  teams,
  upcomingEvents,
} from "@/data/community/demo";
import {
  EmptyState,
  EventCard,
  Status,
} from "@/components/community/shared";
import { TeamIcon } from "@/components/community/icons";
import { ParticipationButton } from "@/components/community/demo-state";
export function generateStaticParams() {
  return teams.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return {
    title:
      teams.find((team) => team.slug === slug)?.name ?? "Equipo no encontrado",
  };
}
export default async function TeamPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const team = teams.find((team) => team.slug === slug);
  if (!team) notFound();
  const related = projects.filter((project) => project.teams.includes(slug));
  const meetings = upcomingEvents().filter((event) => event.team === slug);
  const docs = documents.filter((document) => document.team === slug);
  return (
    <div className="team-detail-page">
      <Link className="text-link back-link" href="/equipos">
        Volver a los equipos
      </Link>
      <div className={`detail-banner ${team.tone}`}>
        <Image
          src={team.image}
          alt="Imagen de ambientación provisional para el equipo"
          fill
          sizes="(max-width: 700px) 100vw, 75vw"
        />
        <div />
        <section>
          <TeamIcon name={team.icon} size={38} />
          <p className="eyebrow">EQUIPO DE TRABAJO</p>
          <h1>{team.name}</h1>
          <p>{team.summary}</p>
        </section>
      </div>
      <div className="detail-grid">
        <div>
          <section className="c-panel">
            <h2>Lo que nos mueve</h2>
            <p>{team.purpose}</p>
            <h3>Nuestros objetivos</h3>
            <ul className="simple-list">
              {team.objectives.map((objective) => (
                <li key={objective}>{objective}</li>
              ))}
            </ul>
          </section>
          <section className="c-panel team-join-panel">
            <p className="eyebrow">FORMAR PARTE</p>
            <h2>Participar en este equipo</h2>
            <p>
              {team.approval
                ? "Puedes enviar una solicitud y el equipo te responderá."
                : "Puedes unirte directamente y empezar a conocer sus proyectos."}
            </p>
            <ParticipationButton
              bucket="teams"
              id={slug}
              approval={team.approval}
              label={team.approval ? "Solicitar unirme al equipo" : "Unirme al equipo"}
              activeLabel={team.approval ? "Retirar solicitud de ejemplo" : "Salir del equipo"}
            />
          </section>
          <section className="detail-section">
            <div className="section-toolbar">
              <div>
                <p className="eyebrow">PARA EXPLORAR</p>
                <h2>Proyectos del equipo</h2>
              </div>
              <span className="fine-print">{related.length} {related.length === 1 ? "espacio" : "espacios"}</span>
            </div>
            {related.length ? (
              <div className="team-project-scroll" tabIndex={0} aria-label="Proyectos del equipo">
                {related.map((project) => (
                  <Link className="team-project-row" key={project.slug} href={`/proyectos/${project.slug}`}>
                    <span>
                      <strong>{project.title}</strong>
                      <small>{project.summary}</small>
                    </span>
                    <Status status={project.status} />
                  </Link>
                ))}
              </div>
            ) : (
              <EmptyState>Aún no hay proyectos ni propuestas para este equipo.</EmptyState>
            )}
          </section>
        </div>
        <aside>
          <section className="c-panel">
            <h2>Próximos encuentros</h2>
            {meetings.length ? (
              meetings.map((event) => (
                <EventCard key={event.id} event={event} />
              ))
            ) : (
              <p>
                Aún no hay encuentros de ejemplo publicados para este equipo.
              </p>
            )}
          </section>
          <section className="c-panel">
            <h2>Documentos</h2>
            {docs.length ? (
              docs.map((doc) => (
                <p key={doc.id}>
                  <Link className="text-link" href={`/biblioteca#${doc.id}`}>
                    {doc.title}
                  </Link>
                </p>
              ))
            ) : (
              <p>Aún no hay documentos de ejemplo.</p>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}
