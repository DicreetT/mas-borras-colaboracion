import type { CSSProperties } from "react";
import { milestoneProgress } from "@/domain/community/progress";
import type { Milestone } from "@/domain/community/types";

export function MeditatingMonk() {
  return (
    <svg viewBox="0 0 160 170" fill="none" aria-hidden="true">
      <circle cx="80" cy="34" r="27" fill="#d3ae85" />
      <path d="M55 22C64-1 94-2 105 22 88 13 70 13 55 22Z" fill="#655f4c" />
      <path
        d="M68 34h5m14 0h5"
        stroke="#70573f"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M55 62h50c17 18 20 40 24 61H31c4-21 7-43 24-61Z"
        fill="#aa7948"
      />
      <path d="m61 62 48 69H43c-4-26 4-50 18-69Z" fill="#d2a35f" />
      <path
        d="M48 94c-26 24-6 28 20 34m44-34c26 24 6 28-20 34"
        stroke="#d3ae85"
        strokeWidth="15"
        strokeLinecap="round"
      />
      <path
        d="M80 137c-24-19-67-29-72-1-6 31 39 30 72 16 33 14 78 15 72-16-5-28-48-18-72 1Z"
        fill="#aa7948"
      />
    </svg>
  );
}
export function LevitationProgress({
  milestones,
  title,
  compact = false,
  percentOverride,
  detailLabel,
}: {
  milestones: readonly Milestone[];
  title: string;
  compact?: boolean;
  percentOverride?: number | null;
  detailLabel?: string;
}) {
  const milestoneResult = milestoneProgress(milestones);
  const percent = percentOverride === undefined ? milestoneResult.percent : percentOverride;
  const completed = milestoneResult.completed;
  const total = milestoneResult.total;
  const label = detailLabel ?? (total ? `${completed} de ${total} hitos` : "Sin hitos definidos");
  return (
    <figure
      className={`levitation ${compact ? "compact" : ""}`}
      aria-label={`${title}: ${percent === null ? "por definir" : `${percent} %, ${label}`}`}
    >
      <div
        className="levitation-scene"
        style={{ "--progress": (percent ?? 0) / 100 } as CSSProperties}
        aria-hidden="true"
      >
        <div className="monk-position">
          <div className="monk-float">
            <MeditatingMonk />
          </div>
        </div>
        <div className="monk-shadow" />
        <svg className="monk-ground" viewBox="0 0 180 20">
          <path
            d="M3 16Q90-7 177 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
        <div className="levitation-track">
          <span />
        </div>
      </div>
      <figcaption>
        <strong>{percent === null ? "—" : `${percent} %`}</strong>
        <span>
          {label}
        </span>
      </figcaption>
    </figure>
  );
}
