"use client";

import { useState } from "react";
import Link from "next/link";
import { BedDouble, CalendarPlus, Hammer, Shirt } from "lucide-react";
import type { PhysicalParticipation, ToolItem } from "@/domain/community/types";
import { financedAmount } from "@/data/community/stays";

const euro = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

function ToolGroup({ title, items }: { title: string; items: ToolItem[] }) {
  if (!items.length) return null;
  return (
    <div className="tool-group">
      <h4>{title}</h4>
      <ul>
        {items.map((item) => (
          <li key={item.name}>
            <strong>{item.name}</strong>
            {item.note ? <span>{item.note}</span> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function StayOptions({
  physical,
  compact = false,
  projectSlug,
  projectTitle,
}: {
  physical: PhysicalParticipation;
  compact?: boolean;
  projectSlug?: string;
  projectTitle?: string;
}) {
  const [room, setRoom] = useState<"private" | "shared">("private");
  const [amountIndex, setAmountIndex] = useState(4);
  const [financing, setFinancing] = useState<50 | 70 | "">("");
  const amounts = room === "private" ? [110, 120, 130, 140, 150] : [90, 100, 110, 120, 130, 135];
  const safeIndex = Math.min(amountIndex, amounts.length - 1);
  const nightly = amounts[safeIndex] ?? amounts[0];
  const totalCents = nightly * 3 * 100;
  const financed = financing ? financedAmount(totalCents, financing) : null;
  const atMas = physical.tools.filter((item) => item.availability === "mas");
  const needed = physical.tools.filter((item) => item.availability === "needed");
  const optional = physical.tools.filter((item) => item.availability === "optional");

  return (
    <section className={`stay-options ${compact ? "compact" : ""}`}>
      <div className="stay-options-heading">
        <div>
          <p className="eyebrow">FASE PRESENCIAL</p>
          <h2>{compact ? "Colaboración en el Mas" : "Usar una estancia para colaborar"}</h2>
        </div>
        <BedDouble size={30} strokeWidth={1.3} aria-hidden="true" />
      </div>
      <p>{physical.summary}</p>
      <p className="fine-print">
        Cuando una parte requiere ir físicamente al Mas, la estancia tiene un coste orientativo. Tú decides qué modalidad puedes o quieres aportar; se confirma con coordinación. Suele incluir comida y alojamiento.
      </p>
      <details className="stay-details" open={!compact}>
        <summary>Ver modalidades de estancia y apoyo</summary>
        <div className="stay-room-options">
          <label className={room === "private" ? "selected" : ""}>
            <input type="radio" name={`room-${projectSlug ?? "stay"}-${projectTitle ?? "main"}`} checked={room === "private"} onChange={() => { setRoom("private"); setAmountIndex(4); }} />
            <span><strong>Habitación individual</strong><small>Desde 110 € hasta 150 € por noche</small></span>
          </label>
          <label className={room === "shared" ? "selected" : ""}>
            <input type="radio" name={`room-${projectSlug ?? "stay"}-${projectTitle ?? "main"}`} checked={room === "shared"} onChange={() => { setRoom("shared"); setAmountIndex(0); }} />
            <span><strong>Habitación compartida</strong><small>Desde 90 € hasta 135 € por noche</small></span>
          </label>
        </div>
        <div className="stay-slider">
          <div className="stay-slider-heading"><span>Aportación por noche</span><strong>{euro.format(nightly)}</strong></div>
          <input
            aria-label="Aportación por noche"
            type="range"
            min="0"
            max={amounts.length - 1}
            step="1"
            value={safeIndex}
            onChange={(event) => setAmountIndex(Number(event.target.value))}
          />
          <div className="stay-slider-labels"><span>{euro.format(amounts[0])}</span><span>{euro.format(amounts[amounts.length - 1])}</span></div>
          <p>Estancia orientativa de 3 noches: <strong>{euro.format(totalCents / 100)}</strong>. Puedes moverlo según lo que quieras o puedas aportar.</p>
        </div>
        <div className="financing-box">
          <label>
            Si necesitas apoyo, elige una referencia
            <select value={financing} onChange={(event) => setFinancing(event.target.value ? Number(event.target.value) as 50 | 70 : "")}>
              <option value="">Sin financiación seleccionada</option>
              {physical.financingOptions.map((item) => (
                <option key={item.percent} value={item.percent}>{item.label}</option>
              ))}
            </select>
          </label>
          {financed ? (
            <p role="status">
              En esta simulación, el apoyo sería de <strong>{euro.format(financed.supportCents / 100)}</strong> y quedarían <strong>{euro.format(financed.remainingCents / 100)}</strong> por aportar.
            </p>
          ) : null}
        </div>
        {physical.ownLaundryOption ? (
          <div className="stay-note">
            <Shirt size={22} aria-hidden="true" />
            <p><strong>Traer tus propias sábanas y toallas</strong><br />Puedes encargarte de tu lavandería para reducir ese coste. Se acuerda al confirmar la estancia.</p>
          </div>
        ) : null}
      </details>
      <details className="tools-details">
        <summary><Hammer size={19} aria-hidden="true" /> Herramientas y materiales</summary>
        <p>{physical.materialsNote}</p>
        <div className="tools-grid">
          <ToolGroup title="El Mas ya dispone de" items={atMas} />
          <ToolGroup title="Necesitamos conseguir o traer" items={needed} />
          <ToolGroup title="Opcional para quien pueda" items={optional} />
        </div>
      </details>
      {projectSlug ? (
        <Link className="c-button secondary stay-event-link" href={`/calendario?nuevo=1&proyecto=${encodeURIComponent(projectSlug)}&titulo=${encodeURIComponent(projectTitle ?? "Encuentro presencial")}`}>
          <CalendarPlus size={18} aria-hidden="true" />
          Proponer un evento presencial
        </Link>
      ) : null}
    </section>
  );
}
