"use client";
import { useState } from "react";
import { projects, teams } from "@/data/community/demo";
import { projectStatuses } from "@/domain/community/types";
import { EmptyState, ProjectCard } from "./shared";
export function ProjectExplorer() {
  const [team, setTeam] = useState("");
  const [status, setStatus] = useState("");
  const [query, setQuery] = useState("");
  const filtered = projects.filter(
    (project) =>
      (!team || project.teams.includes(team)) &&
      (!status || project.status === status) &&
      project.title
        .toLocaleLowerCase("es")
        .includes(query.toLocaleLowerCase("es")),
  );
  return (
    <>
      <div className="filter-bar">
        <label>
          Buscar un proyecto
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="¿Qué te gustaría encontrar?"
          />
        </label>
        <label>
          Equipo
          <select value={team} onChange={(e) => setTeam(e.target.value)}>
            <option value="">Todos los equipos</option>
            {teams.map((team) => (
              <option key={team.slug} value={team.slug}>
                {team.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Estado
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">Todos los estados</option>
            {projectStatuses.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </label>
      </div>
      <p className="result-count" role="status">
        {filtered.length}{" "}
        {filtered.length === 1 ? "proyecto de ejemplo" : "proyectos de ejemplo"}
      </p>
      <div className="project-stack directory-projects">
        {filtered.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
      {!filtered.length ? (
        <EmptyState>
          No hay proyectos con esta combinación. Prueba otro equipo o estado.
          <button
            className="c-button secondary"
            onClick={() => {
              setTeam("");
              setStatus("");
              setQuery("");
            }}
          >
            Ver todos los proyectos
          </button>
        </EmptyState>
      ) : null}
    </>
  );
}
