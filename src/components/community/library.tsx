"use client";
import { useState } from "react";
import { Download, FileText } from "lucide-react";
import { documents, teams } from "@/data/community/demo";
import { EmptyState } from "./shared";
export function DocumentLibrary() {
  const [team, setTeam] = useState("");
  const [category, setCategory] = useState("");
  const [query, setQuery] = useState("");
  const filtered = documents.filter(
    (doc) =>
      (!team || doc.team === team) &&
      (!category || doc.category === category) &&
      `${doc.title} ${doc.description}`
        .toLocaleLowerCase("es")
        .includes(query.toLocaleLowerCase("es")),
  );
  return (
    <>
      <div className="filter-bar">
        <label>
          Buscar un documento
          <input
            type="search"
            placeholder="Título o descripción"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <label>
          Equipo
          <select value={team} onChange={(e) => setTeam(e.target.value)}>
            <option value="">Todos los equipos</option>
            {teams.map((team) => (
              <option value={team.slug} key={team.slug}>
                {team.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Categoría
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Todas las categorías</option>
            {[...new Set(documents.map((doc) => doc.category))].map(
              (category) => (
                <option key={category}>{category}</option>
              ),
            )}
          </select>
        </label>
      </div>
      <p className="result-count" role="status">
        {filtered.length}{" "}
        {filtered.length === 1
          ? "documento de demostración"
          : "documentos de demostración"}
        . Las descargas de ejemplo son archivos de texto.
      </p>
      <div className="document-stack">
        {filtered.map((doc) => (
          <article id={doc.id} className="c-panel document-card" key={doc.id}>
            <FileText
              className="document-icon"
              size={32}
              strokeWidth={1.4}
              aria-hidden="true"
            />
            <div>
              <p className="eyebrow">
                {doc.category} ·{" "}
                {teams.find((team) => team.slug === doc.team)?.name}
              </p>
              <h2>{doc.title}</h2>
              <p>{doc.description}</p>
              <p className="fine-print">
                {new Intl.DateTimeFormat("es-ES", {
                  dateStyle: "long",
                  timeZone: "Europe/Madrid",
                }).format(new Date(`${doc.date}T12:00:00Z`))}{" "}
                · {doc.author}
              </p>
              <details>
                <summary>Leer documento de ejemplo</summary>
                <div className="document-content">{doc.content}</div>
              </details>
              <a
                className="text-link download-link"
                download={`${doc.id}-demo.txt`}
                href={`/demo-documents/${doc.id}.txt`}
              >
                <Download size={18} aria-hidden="true" />
                Descargar ejemplo (.txt)
              </a>
            </div>
          </article>
        ))}
      </div>
      {!filtered.length ? (
        <EmptyState>
          No hay documentos para estos filtros. Prueba otra búsqueda o equipo.
        </EmptyState>
      ) : null}
      <p className="gentle-note">
        Los documentos reales se guardarán en un espacio privado con permisos en
        una fase posterior. Aquí no se muestran archivos privados del Mas.
      </p>
    </>
  );
}
