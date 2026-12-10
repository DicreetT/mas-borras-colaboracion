"use client";

import {
  createContext,
  useContext,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import Link from "next/link";
import type { CommunityEvent, Milestone } from "@/domain/community/types";

type Bucket = "teams" | "projects" | "tasks" | "events" | "interests" | "saved" | "completedMilestones";
export type AccessKind = "guest" | "member" | "admin";
export interface DemoSession {
  kind: AccessKind;
  name: string;
  email?: string;
  role?: "member" | "coordinator" | "project-lead" | "admin";
  team?: string;
  teams?: string[];
  project?: string;
}
export interface RoleAssignment {
  personId: string;
  personName: string;
  role: "admin" | "coordinator" | "project-lead";
  team?: string;
  teams?: string[];
  project?: string;
}
export interface DemoProposal {
  id: string;
  title: string;
  description: string;
  purpose: string;
  team: string;
  resources: string;
  project?: string;
  stepId?: string;
  author?: string;
  visualColor?: string;
  status?: "pending" | "accepted" | "rejected";
  votes?: number;
  milestones?: string[];
  milestoneDescriptions?: string[];
  milestoneDates?: string[];
  date?: string;
  physical?: {
    requiresStay: boolean;
    toolsAtMas: string;
    toolsNeeded: string;
    materialsNote: string;
  };
}
export interface DateRequest {
  id: string;
  proposalId: string;
  title: string;
  date: string;
  team: string;
  project?: string;
  stepId?: string;
  source: "project" | "idea";
  status: "pending-head" | "pending-admin" | "accepted" | "rejected";
  author: string;
}
export interface DemoState {
  teams: string[];
  projects: string[];
  tasks: string[];
  events: string[];
  interests: string[];
  saved: string[];
  proposals: DemoProposal[];
  session: DemoSession | null;
  roleAssignments: RoleAssignment[];
  customEvents: CommunityEvent[];
  dateRequests: DateRequest[];
  completedMilestones: string[];
  voteCounts: Record<string, number>;
  milestoneOverrides: Record<string, Milestone[]>;
}
export function isPublishedEvent(event: CommunityEvent, state: DemoState) {
  if (event.approvalStatus === "pending") return false;
  if (event.dateRequestId) {
    const request = state.dateRequests.find((item) => item.id === event.dateRequestId);
    if (!request || request.status !== "accepted") return false;
  }
  if (event.proposalId) {
    return state.proposals.some(
      (proposal) => proposal.id === event.proposalId && proposal.status === "accepted",
    );
  }
  return !event.source || event.source === "fixture" || event.source === "admin";
}
export function getProjectMilestones(projectSlug: string, fallback: Milestone[], state: DemoState) {
  return state.milestoneOverrides[projectSlug] ?? fallback;
}
const empty: DemoState = {
  teams: [],
  projects: [],
  tasks: [],
  events: [],
  interests: [],
  saved: [],
  proposals: [],
  session: null,
  roleAssignments: [],
  customEvents: [],
  dateRequests: [],
  completedMilestones: [],
  voteCounts: {},
  milestoneOverrides: {},
};
const emptySnapshot = JSON.stringify(empty);
const key = "amigos-del-mas-demo-v1";
const changeEvent = "amigos-demo-change";
function subscribe(callback: () => void) {
  window.addEventListener(changeEvent, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(changeEvent, callback);
    window.removeEventListener("storage", callback);
  };
}
function snapshot() {
  try {
    return localStorage.getItem(key) ?? emptySnapshot;
  } catch {
    return emptySnapshot;
  }
}
function parse(value: string): DemoState {
  try {
    const data = JSON.parse(value);
    if (!data || typeof data !== "object") return empty;
    const list = (name: Bucket) =>
      Array.isArray(data[name])
        ? data[name]
            .filter((item: unknown) => typeof item === "string")
            .slice(0, 100)
        : [];
    const proposals = Array.isArray(data.proposals)
      ? data.proposals
          .filter(
            (p: unknown) =>
              p &&
              typeof p === "object" &&
              [
                "id",
                "title",
                "description",
                "purpose",
                "team",
                "resources",
              ].every(
                (field) =>
                  typeof (p as Record<string, unknown>)[field] === "string",
              ),
          )
          .slice(0, 30)
      : [];
    const session =
      data.session &&
      typeof data.session === "object" &&
      (data.session.kind === "guest" ||
        data.session.kind === "member" ||
        data.session.kind === "admin") &&
      typeof data.session.name === "string"
        ? {
            kind: data.session.kind,
            name: data.session.name.slice(0, 80),
            email: typeof data.session.email === "string" ? data.session.email.slice(0, 160) : undefined,
            role: data.session.role === "coordinator" || data.session.role === "project-lead" || data.session.role === "admin" || data.session.role === "member" ? data.session.role : undefined,
            team: typeof data.session.team === "string" ? data.session.team.slice(0, 80) : undefined,
            teams: Array.isArray(data.session.teams)
              ? data.session.teams.filter((team: unknown): team is string => typeof team === "string").slice(0, 10)
              : undefined,
            project: typeof data.session.project === "string" ? data.session.project.slice(0, 120) : undefined,
          }
        : null;
    const roleAssignments = Array.isArray(data.roleAssignments)
      ? data.roleAssignments
          .filter(
            (role: unknown) =>
              role &&
              typeof role === "object" &&
              typeof (role as Record<string, unknown>).personId === "string" &&
              typeof (role as Record<string, unknown>).personName === "string" &&
              ((role as Record<string, unknown>).role === "admin" ||
                (role as Record<string, unknown>).role === "coordinator" ||
                (role as Record<string, unknown>).role === "project-lead"),
          )
          .slice(0, 40)
          .map((role: Record<string, unknown>) => ({
            ...role,
            teams: Array.isArray(role.teams)
              ? role.teams.filter((team): team is string => typeof team === "string").slice(0, 10)
              : undefined,
          })) as RoleAssignment[]
      : [];
    const customEvents = Array.isArray(data.customEvents)
      ? data.customEvents
          .filter(
            (event: unknown) =>
              event &&
              typeof event === "object" &&
              ["id", "title", "description", "team", "start", "end", "location"].every(
                (field) => typeof (event as Record<string, unknown>)[field] === "string",
              ),
          )
          .slice(0, 60) as CommunityEvent[]
      : [];
    const dateRequests = Array.isArray(data.dateRequests)
      ? data.dateRequests
          .filter(
            (request: unknown) =>
              request &&
              typeof request === "object" &&
              ["id", "proposalId", "title", "date", "team", "source", "status", "author"].every(
                (field) => typeof (request as Record<string, unknown>)[field] === "string",
              ) &&
              ((request as Record<string, unknown>).source === "project" || (request as Record<string, unknown>).source === "idea") &&
              ["pending-head", "pending-admin", "accepted", "rejected"].includes(String((request as Record<string, unknown>).status)),
          )
          .slice(0, 60)
          .map((request: Record<string, unknown>) => ({
            id: String(request.id),
            proposalId: String(request.proposalId),
            title: String(request.title),
            date: String(request.date),
            team: String(request.team),
            project: typeof request.project === "string" ? request.project : undefined,
            stepId: typeof request.stepId === "string" ? request.stepId : undefined,
            source: request.source as DateRequest["source"],
            status: request.status as DateRequest["status"],
            author: String(request.author),
          }))
      : [];
    return {
      teams: list("teams"),
      projects: list("projects"),
      tasks: list("tasks"),
      events: list("events"),
      interests: list("interests"),
      saved: list("saved"),
      proposals,
      session,
      roleAssignments,
      customEvents,
      dateRequests,
      completedMilestones: list("completedMilestones"),
      voteCounts: data.voteCounts && typeof data.voteCounts === "object"
        ? Object.fromEntries(
            Object.entries(data.voteCounts)
              .filter((entry): entry is [string, unknown] => typeof entry[0] === "string" && typeof entry[1] === "number")
              .map(([id, count]) => [id, Math.max(0, Math.round(count as number))]),
          )
        : {},
      milestoneOverrides: data.milestoneOverrides && typeof data.milestoneOverrides === "object"
        ? Object.fromEntries(
            Object.entries(data.milestoneOverrides)
              .filter((entry): entry is [string, unknown] => Array.isArray(entry[1]))
              .map(([slug, value]) => [slug, (value as unknown[]).filter((milestone): milestone is Milestone => Boolean(milestone && typeof milestone === "object" && typeof (milestone as Record<string, unknown>).id === "string" && typeof (milestone as Record<string, unknown>).title === "string")).map((milestone) => ({
                id: milestone.id,
                title: milestone.title,
                description: typeof milestone.description === "string" ? milestone.description : undefined,
                completed: Boolean(milestone.completed),
              }))]),
          )
        : {},
    };
  } catch {
    return empty;
  }
}
const DemoContext = createContext<{
  state: DemoState;
  toggle: (bucket: Bucket, id: string) => boolean;
  propose: (proposal: DemoProposal) => boolean;
  reviewProposal: (id: string, status: "pending" | "accepted" | "rejected") => boolean;
  removeProposal: (id: string) => boolean;
  completeMilestone: (projectSlug: string, milestoneId: string) => boolean;
  voteProposal: (id: string, amount: 1 | -1) => boolean;
  updateMilestones: (projectSlug: string, milestones: Milestone[]) => boolean;
  reviewEvent: (id: string, status: "pending" | "accepted") => boolean;
  signIn: (session: DemoSession) => boolean;
  signOut: () => boolean;
  setRole: (assignment: RoleAssignment) => boolean;
  removeRole: (personId: string) => boolean;
  addEvent: (event: CommunityEvent) => boolean;
  addDateRequest: (request: DateRequest) => boolean;
  reviewDateRequest: (id: string, status: DateRequest["status"]) => boolean;
  reset: () => boolean;
} | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  // Use the same empty snapshot during SSR and the first hydration render.
  // localStorage is read only after React has attached the client tree, which
  // prevents the server and browser from rendering different access cards.
  const serializedState = useSyncExternalStore(subscribe, snapshot, () => emptySnapshot);
  const state = parse(serializedState);
  const [, forceRender] = useState(0);
  const [error, setError] = useState("");
  const write = (next: DemoState) => {
    try {
      localStorage.setItem(key, JSON.stringify(next));
      window.dispatchEvent(new Event(changeEvent));
      forceRender((value) => value + 1);
      setError("");
      return true;
    } catch {
      setError(
        "El navegador no permite guardar la demo. Habilita el almacenamiento local para probar la participación.",
      );
      return false;
    }
  };
  return (
    <DemoContext.Provider
      value={{
        state,
        toggle: (bucket, id) => {
          const latest = parse(snapshot());
          return write({
            ...latest,
            [bucket]: latest[bucket].includes(id)
              ? latest[bucket].filter((value) => value !== id)
              : [...latest[bucket], id],
          });
        },
        propose: (proposal) => {
          const latest = parse(snapshot());
          if (latest.proposals.length >= 30) {
            setError(
              "Esta demo admite hasta 30 propuestas. Puedes restablecerla desde Mi espacio.",
            );
            return false;
          }
          return write({
            ...latest,
            proposals: [...latest.proposals, proposal],
            voteCounts: { ...latest.voteCounts, [proposal.id]: latest.voteCounts[proposal.id] ?? proposal.votes ?? 0 },
          });
        },
        reviewProposal: (id, status) => {
          const latest = parse(snapshot());
          const exists = latest.proposals.some((proposal) => proposal.id === id);
          if (!exists) return false;
          return write({
            ...latest,
            proposals: latest.proposals.map((proposal) =>
              proposal.id === id ? { ...proposal, status } : proposal,
            ),
            customEvents: latest.customEvents.map((event) =>
              event.proposalId === id
                ? { ...event, approvalStatus: status === "accepted" ? "accepted" : "pending" }
                : event,
            ),
          });
        },
        removeProposal: (id) => {
          const latest = parse(snapshot());
          if (!latest.proposals.some((proposal) => proposal.id === id)) return false;
          return write({
            ...latest,
            proposals: latest.proposals.filter((proposal) => proposal.id !== id),
            voteCounts: Object.fromEntries(Object.entries(latest.voteCounts).filter(([proposalId]) => proposalId !== id)),
          });
        },
        completeMilestone: (projectSlug, milestoneId) => {
          const latest = parse(snapshot());
          const milestoneKey = `${projectSlug}:${milestoneId}`;
          if (latest.completedMilestones.includes(milestoneKey)) return true;
          return write({
            ...latest,
            completedMilestones: [...latest.completedMilestones, milestoneKey],
          });
        },
        voteProposal: (id, amount) => {
          const latest = parse(snapshot());
          if (!latest.proposals.some((proposal) => proposal.id === id)) return false;
          return write({
            ...latest,
            voteCounts: {
              ...latest.voteCounts,
              [id]: Math.max(0, (latest.voteCounts[id] ?? 0) + amount),
            },
          });
        },
        updateMilestones: (projectSlug, milestones) => {
          const latest = parse(snapshot());
          return write({
            ...latest,
            milestoneOverrides: {
              ...latest.milestoneOverrides,
              [projectSlug]: milestones.slice(0, 40),
            },
          });
        },
        reviewEvent: (id, status) => {
          const latest = parse(snapshot());
          const exists = latest.customEvents.some((event) => event.id === id);
          if (!exists) return false;
          return write({
            ...latest,
            customEvents: latest.customEvents.map((event) =>
              event.id === id ? { ...event, approvalStatus: status } : event,
            ),
          });
        },
        signIn: (session) => {
          const latest = parse(snapshot());
          return write({ ...latest, session });
        },
        signOut: () => {
          const latest = parse(snapshot());
          return write({ ...latest, session: null });
        },
        setRole: (assignment) => {
          const latest = parse(snapshot());
          const withoutPerson = latest.roleAssignments.filter(
            (role) => role.personId !== assignment.personId,
          );
          return write({ ...latest, roleAssignments: [...withoutPerson, assignment] });
        },
        removeRole: (personId) => {
          const latest = parse(snapshot());
          return write({
            ...latest,
            roleAssignments: latest.roleAssignments.filter((role) => role.personId !== personId),
          });
        },
        addEvent: (event) => {
          const latest = parse(snapshot());
          if (latest.customEvents.length >= 60) {
            setError("Esta demo admite hasta 60 eventos locales.");
            return false;
          }
          if (latest.customEvents.some((item) => item.id === event.id)) return false;
          return write({ ...latest, customEvents: [...latest.customEvents, event] });
        },
        addDateRequest: (request) => {
          const latest = parse(snapshot());
          if (latest.dateRequests.length >= 60) {
            setError("Esta demo admite hasta 60 solicitudes de fecha locales.");
            return false;
          }
          if (latest.dateRequests.some((item) => item.id === request.id)) return false;
          return write({ ...latest, dateRequests: [...latest.dateRequests, request] });
        },
        reviewDateRequest: (id, status) => {
          const latest = parse(snapshot());
          if (!latest.dateRequests.some((request) => request.id === id)) return false;
          return write({
            ...latest,
            dateRequests: latest.dateRequests.map((request) =>
              request.id === id ? { ...request, status } : request,
            ),
            customEvents: latest.customEvents.map((event) =>
              event.dateRequestId === id
                ? { ...event, approvalStatus: status === "accepted" ? "accepted" : "pending" }
                : event,
            ),
          });
        },
        reset: () => write(empty),
      }}
    >
      {error ? (
        <p role="alert" className="demo-error">
          {error}
        </p>
      ) : null}
      {children}
    </DemoContext.Provider>
  );
}
export function useDemo() {
  const context = useContext(DemoContext);
  if (!context) throw new Error("DemoProvider required");
  return context;
}

export function ResetDemo() {
  const { reset } = useDemo();
  const [confirm, setConfirm] = useState(false);
  const [message, setMessage] = useState("");
  return (
    <section className="gentle-note">
      <h2>Volver a empezar</h2>
      <p>
        Puedes borrar tus selecciones y borradores de ejemplo de este navegador.
        No afecta al programa de estancias ni a ninguna cuenta real.
      </p>
      {confirm ? (
        <div
          className="inline-confirm"
          role="group"
          aria-label="Restablecer demostración"
        >
          <p>Se borrarán las selecciones y propuestas locales de esta demo.</p>
          <button
            className="c-button secondary"
            onClick={() => {
              if (reset()) {
                setMessage(
                  "Demo restablecida. Puedes volver a explorar desde cero.",
                );
                setConfirm(false);
              }
            }}
          >
            Sí, restablecer la demo
          </button>
          <button className="c-button plain" onClick={() => setConfirm(false)}>
            Conservar mis selecciones
          </button>
        </div>
      ) : (
        <button className="c-button secondary" onClick={() => setConfirm(true)}>
          Restablecer mi demo
        </button>
      )}
      <p className="action-message" role="status">
        {message}
      </p>
    </section>
  );
}

export function ParticipationButton({
  bucket,
  id,
  label,
  activeLabel,
  approval = false,
  collaborationHref,
}: {
  bucket: Bucket;
  id: string;
  label: string;
  activeLabel: string;
  approval?: boolean;
  collaborationHref?: string;
}) {
  const { state, toggle } = useDemo();
  const isGuest = state.session?.kind === "guest";
  const active = !isGuest && state[bucket].includes(id);
  const [confirm, setConfirm] = useState(false);
  const [message, setMessage] = useState("");
  function act() {
    if (isGuest) {
      setMessage("Para participar, crea tu inscripción o entra con tu cuenta.");
      setConfirm(false);
      return;
    }
    if (toggle(bucket, id))
      setMessage(
        active
          ? "Participación retirada de esta demo."
          : approval
            ? "Solicitud de ejemplo guardada. No se ha enviado a ningún equipo."
            : "Guardado en tu espacio de demostración. No es una inscripción real.",
      );
    setConfirm(false);
  }
  return (
    <div className="participation">
      <button
        className={`c-button ${active ? "secondary" : ""}`}
        type="button"
        aria-pressed={active}
        onClick={() => (active ? setConfirm(true) : act())}
      >
        {active ? activeLabel : label}
      </button>
      {confirm ? (
        <div
          className="inline-confirm"
          role="group"
          aria-label="Confirmar retirada de participación"
        >
          <p>¿Quieres retirar esta participación de la demo?</p>
          <button className="c-button secondary" onClick={act}>
            Sí, retirarme
          </button>
          <button className="c-button plain" onClick={() => setConfirm(false)}>
            Seguir participando
          </button>
        </div>
      ) : null}
      <span className="action-message" role="status">
        {message}
      </span>
      {active && collaborationHref ? (
        <Link className="collaboration-link" href={collaborationHref}>
          Abrir espacio de colaboración →
        </Link>
      ) : null}
    </div>
  );
}
