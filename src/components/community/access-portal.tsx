"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LogIn, UserRound, UsersRound } from "lucide-react";
import { useDemo } from "./demo-state";

type Mode = "entry" | "login" | "register";

export function AccessPortal({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const { state, signIn, signOut } = useDemo();
  const [mode, setMode] = useState<Mode>("entry");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function enter(kind: "guest" | "member" | "admin", displayName: string) {
    signIn({ kind, name: displayName, email: email || undefined });
    setMessage(kind === "guest" ? "Has entrado como invitado." : "Sesión de ejemplo iniciada.");
    router.push(kind === "guest" ? "/inicio" : "/mi-espacio");
  }

  if (state.session) {
    if (state.session.kind === "guest") {
      return (
        <section className={`access-session ${compact ? "compact" : ""} access-guest-card`}>
          <div className="access-icon"><UserRound size={25} aria-hidden="true" /></div>
          <div>
            <p className="eyebrow">INVITADA</p>
            <h2>Estás explorando como invitada</h2>
            <p>Para tener Mi espacio, guardar participaciones y aportar ideas, crea tu inscripción.</p>
          </div>
          <div className="access-actions">
            <Link className="c-button" href="/ingreso">Crear mi inscripción</Link>
            <button className="c-button plain" type="button" onClick={() => { signOut(); setMessage("Has cerrado la sesión local."); }}>Salir</button>
          </div>
          {message ? <p className="action-message" role="status">{message}</p> : null}
        </section>
      );
    }
    return (
      <section className={`access-session ${compact ? "compact" : ""}`}>
        <div className="access-icon"><UserRound size={25} aria-hidden="true" /></div>
        <div>
          <p className="eyebrow">SESIÓN LOCAL</p>
          <h2>Hola, {state.session.name}</h2>
          <p>
            Tus selecciones y solicitudes se guardan en este navegador durante esta demo.
          </p>
        </div>
        <div className="access-actions">
          <Link className="c-button secondary" href="/mi-espacio">Ir a Mi espacio</Link>
          <button className="c-button plain" type="button" onClick={() => { signOut(); setMessage("Has cerrado la sesión local."); }}>Cerrar sesión</button>
        </div>
        {message ? <p className="action-message" role="status">{message}</p> : null}
      </section>
    );
  }

  if (compact) {
    return (
      <section className="access-session compact access-guest-card">
        <div className="access-icon"><UserRound size={25} aria-hidden="true" /></div>
        <div>
          <h2>Acceso a tu espacio</h2>
          <p>Entra, inscríbete o sigue como invitado.</p>
        </div>
        <Link className="c-button" href="/ingreso">Entrar o inscribirme</Link>
      </section>
    );
  }

  return (
    <section className="access-portal c-panel">
      <div className="access-heading">
        <div className="access-icon"><LogIn size={26} aria-hidden="true" /></div>
        <div>
          <p className="eyebrow">TU PUERTA DE ENTRADA</p>
          <h2>Entra a Amigos del Mas</h2>
          <p>Primero puedes mirar. Cuando quieras participar, crea tu inscripción.</p>
        </div>
      </div>
      {mode === "entry" ? (
        <>
        <div className="access-choice-grid">
          <button className="access-choice" type="button" onClick={() => enter("guest", "Invitado") }>
            <UserRound size={24} aria-hidden="true" /><strong>Seguir como invitado</strong>
            <span>Explorar equipos, proyectos y calendario sin inscribirte.</span>
          </button>
          <button className="access-choice" type="button" onClick={() => setMode("register")}>
            <UsersRound size={24} aria-hidden="true" /><strong>Crear mi inscripción</strong>
            <span>Guardar intereses y solicitar entrar en equipos.</span>
          </button>
          <button className="access-choice" type="button" onClick={() => setMode("login")}>
            <LogIn size={24} aria-hidden="true" /><strong>Ya estoy inscrito</strong>
            <span>Entrar con tu correo y contraseña.</span>
          </button>
        </div>
        <button className="demo-admin-link" type="button" onClick={() => enter("admin", "Administradora de ejemplo")}>
          Probar vista de administradora · solo demo local
        </button>
        </>
      ) : (
        <form className="access-form" onSubmit={(event) => { event.preventDefault(); enter("member", name.trim() || "Amigo del Mas"); }}>
          <div className="access-tabs" role="tablist" aria-label="Acceso">
            <button type="button" className={mode === "login" ? "active" : ""} onClick={() => setMode("login")}>Ya estoy inscrito</button>
            <button type="button" className={mode === "register" ? "active" : ""} onClick={() => setMode("register")}>Crear inscripción</button>
          </div>
          {mode === "register" ? <label>Cómo te llamamos<input required value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" /></label> : null}
          <label>Correo electrónico<input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" /></label>
          <label>Contraseña<input required minLength={6} type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} /></label>
          <p className="fine-print">Demo local: no se envían estos datos a ningún servidor.</p>
          <div className="access-form-actions">
            <button className="c-button" type="submit">{mode === "login" ? "Entrar" : "Crear mi inscripción"}</button>
            <button className="c-button plain" type="button" onClick={() => setMode("entry")}>Volver</button>
          </div>
        </form>
      )}
      {message ? <p className="action-message" role="status">{message}</p> : null}
      <p className="fine-print">En una siguiente fase conectaremos este flujo con cuentas reales, invitaciones y permisos.</p>
    </section>
  );
}
