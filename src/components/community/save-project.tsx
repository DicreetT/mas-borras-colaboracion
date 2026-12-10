"use client";
import { Heart } from "lucide-react";
import { useDemo } from "./demo-state";
export function SaveProject({ slug }: { slug: string }) {
  const { state, toggle } = useDemo();
  const saved = state.saved.includes(slug);
  return (
    <button
      type="button"
      className={`save-project ${saved ? "is-saved" : ""}`}
      onClick={() => toggle("saved", slug)}
      aria-pressed={saved}
      aria-label={
        saved
          ? "Quitar proyecto de guardados"
          : "Guardar proyecto en Mi espacio"
      }
      title={saved ? "Quitar de guardados" : "Guardar proyecto"}
    >
      <Heart
        size={22}
        strokeWidth={1.5}
        fill={saved ? "currentColor" : "none"}
      />
    </button>
  );
}
