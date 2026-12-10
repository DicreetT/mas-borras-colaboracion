export const dynamic = "force-dynamic";

import Link from "next/link";
import { notFound } from "next/navigation";
import { documents, projects, tasks } from "@/data/community/demo";
import { Status, TeamNames } from "@/components/community/shared";
import { ProjectStepBoard } from "@/components/community/project-step-board";
import { ProjectCalendar } from "@/components/community/project-calendar";
import { ProjectProgressPanel } from "@/components/community/project-progress-panel";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return { title: projects.find((project) => project.slug === slug)?.title ?? "Proyecto no encontrado" };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const relatedTasks = tasks.filter((task) => task.project === slug);
  const docs = documents.filter((doc) => doc.project === slug);

  return (
    <>
      <Link className="text-link back-link" href="/proyectos">Volver a los proyectos</Link>
      <div className="project-detail-heading">
        <div>
          <p className="eyebrow">UN PROYECTO COMPARTIDO</p>
          <h1>{project.title}</h1>
          <p>{project.summary}</p>
          <TeamNames slugs={project.teams} />
        </div>
        <Status status={project.status} />
      </div>
      <div className="detail-grid">
        <div>
          <section className="c-panel project-overview">
            <div className="project-overview-grid">
              <div>
                <h2>Para qué lo hacemos</h2>
                <p>{project.objective}</p>
              </div>
              <div>
                <h2>Recursos que necesitamos</h2>
                <p>{project.resources}</p>
              </div>
            </div>
            <div className="project-overview-teams">
              <h3>Equipos que suman</h3>
              <TeamNames slugs={project.teams} />
            </div>
          </section>
          <ProjectProgressPanel project={project} />
          <ProjectStepBoard project={project} tasks={relatedTasks} />
          <ProjectCalendar projectSlug={slug} />
        </div>
        <aside>
          <section className="c-panel">
            <h2>Documentos del proyecto</h2>
            {docs.length ? docs.map((doc) => (
              <p key={doc.id}><Link className="text-link" href={`/biblioteca#${doc.id}`}>{doc.title}</Link></p>
            )) : <p>No hay documentos de ejemplo asociados.</p>}
          </section>
        </aside>
      </div>
    </>
  );
}
