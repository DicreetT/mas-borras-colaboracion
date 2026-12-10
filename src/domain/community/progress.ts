import type { Milestone } from "./types";

/** Cada hito pesa igual; el avance económico se calcula por separado. */
export function milestoneProgress(milestones: readonly Milestone[]) {
  const total = milestones.length;
  const completed = milestones.filter(
    (milestone) => milestone.completed,
  ).length;
  return {
    total,
    completed,
    percent: total ? Math.round((completed / total) * 100) : null,
  };
}

export function financialProgress(
  targetCents: number | null,
  coveredCents: number,
) {
  if (targetCents === null || targetCents <= 0) {
    return { percent: null, coveredCents: Math.max(0, coveredCents), remainingCents: null };
  }
  const covered = Math.max(0, coveredCents);
  const percent = Math.min(100, Math.round((covered / targetCents) * 100));
  return {
    percent,
    coveredCents: covered,
    remainingCents: Math.max(0, targetCents - covered),
  };
}
