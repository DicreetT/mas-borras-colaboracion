"use client";

import Link from "next/link";
import { CalendarDays, Leaf } from "lucide-react";
import { improvements, projects, teams, upcomingEvents } from "@/data/community/demo";
import { EventCard, ProjectCard, ImprovementCard, TeamCard, EmptyState } from "@/components/community/shared";
import { isPublishedEvent, useDemo } from "@/components/community/demo-state";

export default function CommunityHome() {
  const { state } = useDemo();
  const visibleCustomEvents = state.customEvents.filter((event) => isPublishedEvent(event, state));
  const nextEvents = [...upcomingEvents(), ...visibleCustomEvents]
    .sort((a, b) => Date.parse(a.start) - Date.parse(b.start));
  return (
    <>
      <div className="home-welcome">
        <div>
          <p className="eyebrow">QUÉ BUENO TENERTE AQUÍ</p>
          <h1>Un lugar para encontrarnos.</h1>
          <p>Conoce los equipos, descubre lo que está brotando y encuentra<br className="wide-break" /> tu manera de formar parte de la vida del Mas.</p>
        </div>
        <div className="welcome-note"><Leaf size={24} strokeWidth={1.3} aria-hidden="true" /><span>Sin prisa.<br />Entre todos.</span></div>
      </div>
      <section aria-labelledby="home-teams">
        <div className="section-label"><h2 id="home-teams">Nuestros equipos</h2><span>Cinco formas de sumar, una misma comunidad</span></div>
        <div className="team-grid">{teams.map((team) => <TeamCard key={team.slug} team={team} />)}</div>
      </section>
      <div className="home-dashboard">
        <section className="c-panel projects-panel" aria-labelledby="home-projects">
          <div className="panel-heading"><div><p className="eyebrow">PROYECTOS QUE NOS REÚNEN</p><h2 id="home-projects">Proyectos en marcha</h2></div><Link className="text-link" href="/proyectos">Ver todos</Link></div>
          <div className="project-stack home-scroll-list">
            {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
          </div>
        </section>
        <div className="home-right">
          <section className="c-panel progress-panel" aria-labelledby="home-progress">
            <p className="eyebrow">CUIDADOS DEL DÍA A DÍA</p><h2 id="home-progress">Cuidados y mejoras del Mas</h2><p className="panel-description">Algunas mejoras concretas que ayudan a sostener los espacios compartidos.</p>
            <div className="improvement-stack home-scroll-list">{improvements.map((improvement) => <ImprovementCard key={improvement.slug} improvement={improvement} compact />)}</div>
            <p className="progress-caption">Cantidades y estados de demostración · sin pagos en esta versión</p><Link className="c-button" href="/mejoras">Ver detalle y cómo colaborar</Link>
          </section>
        </div>
        <section className="c-panel meetings-panel" aria-labelledby="home-meetings">
          <div className="panel-heading"><h2 id="home-meetings"><CalendarDays size={23} strokeWidth={1.5} aria-hidden="true" />Próximos encuentros</h2></div>
          {nextEvents.length ? <div className="event-stack home-scroll-list home-event-scroll">{nextEvents.map((event) => <EventCard event={event} key={event.id} />)}</div> : <EmptyState>De momento no hay próximos encuentros.</EmptyState>}
          <Link className="text-link" href="/calendario">Ver el calendario completo</Link>
        </section>
      </div>
    </>
  );
}
