"use client";

import {
  BookOpen,
  CalendarDays,
  HeartHandshake,
  House,
  Lightbulb,
  Menu,
  UserRound,
  UsersRound,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState, type ReactNode } from "react";
import { Botanical, Lotus } from "./icons";
import { DemoProvider, useDemo } from "./demo-state";
const navigation = [
  { href: "/inicio", label: "Inicio", icon: House },
  { href: "/equipos", label: "Equipos de trabajo", icon: UsersRound },
  { href: "/proyectos", label: "Proyectos", icon: Lightbulb },
  { href: "/calendario", label: "Calendario", icon: CalendarDays },
  { href: "/colaborar", label: "Cómo colaborar", icon: HeartHandshake },
  { href: "/biblioteca", label: "Biblioteca", icon: BookOpen },
  { href: "/mi-espacio", label: "Mi espacio", icon: UserRound },
];
function CommunityShellContent({ children }: { children: ReactNode }) {
  const { state } = useDemo();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const isGuest = state.session?.kind === "guest";
  const visibleNavigation = isGuest ? navigation.filter((item) => item.href !== "/mi-espacio") : navigation;
  return (
    <div className="community">
        <a className="skip-link" href="#contenido">
          Saltar al contenido
        </a>
        <header className="community-header">
          <Image
            src="/images/mas-borras-home.png"
            alt=""
            fill
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            className="header-photo"
          />
          <div className="header-shade" />
          <Link className="community-brand" href="/">
            <Lotus />
            <div>
              <span className="brand-name">Amigos del Mas</span>
              <p>
                Un espacio para conocer, compartir y colaborar
                <br className="desktop-break" /> en la vida del Mas de Borràs.
              </p>
            </div>
          </Link>
          <Link href={isGuest ? "/ingreso" : "/mi-espacio"} className="header-profile">
            <UserRound size={23} strokeWidth={1.5} aria-hidden="true" />
            <span>{isGuest ? "Inscribirme" : "Mi espacio"}</span>
          </Link>
          <span className="photo-note">Imagen provisional del proyecto</span>
        </header>
        <div className="community-body">
          <aside className="community-sidebar">
            <div className="sidebar-top">
              <span>LA VIDA EN COMUNIDAD</span>
              <button
                ref={menuButton}
                className="mobile-menu"
                aria-expanded={open}
                aria-controls="community-navigation"
                onClick={() => setOpen(!open)}
                onKeyDown={(event) => {
                  if (event.key === "Escape") setOpen(false);
                }}
              >
                {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
                {open ? "Cerrar menú" : "Menú"}
              </button>
            </div>
            <nav
              id="community-navigation"
              className={open ? "is-open" : ""}
              aria-label="Navegación principal"
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  setOpen(false);
                  menuButton.current?.focus();
                }
              }}
            >
              {visibleNavigation.map(({ href, label, icon: Icon }) => {
                const active =
                  href === "/" ? pathname === "/" : pathname.startsWith(href);
                return (
                  <Link
                    key={href}
                    href={href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    <Icon size={23} strokeWidth={1.6} aria-hidden="true" />
                    <span>{label}</span>
                  </Link>
                );
              })}
            </nav>
            <div className="sidebar-invitation">
              <Lotus />
              <p>
                Cada pequeño gesto
                <br />
                hace comunidad.
              </p>
              <span>A tu manera. A tu ritmo.</span>
            </div>
            <Botanical />
            <Link href="/estancias" className="legacy-link">
              Programa de estancias
            </Link>
          </aside>
          <div className="community-workspace">
            <div className="demo-ribbon">
              <span className="demo-label">DEMO LOCAL</span>
              <p>
                Un primer vistazo a lo que podemos construir juntos. Datos y
                participación de ejemplo.
              </p>
            </div>
            <main id="contenido" className="community-main" tabIndex={-1}>
              {children}
            </main>
            <footer className="community-footer">
              <span>
                Amigos del Mas <span aria-hidden="true">·</span> Un lugar para
                compartir
              </span>
              <span>
                Demostración con datos ficticios · Imágenes provisionales
              </span>
              <Link href="/estancias">Programa de estancias</Link>
            </footer>
          </div>
        </div>
    </div>
  );
}

export function CommunityShell({ children }: { children: ReactNode }) {
  return <DemoProvider><CommunityShellContent>{children}</CommunityShellContent></DemoProvider>;
}
