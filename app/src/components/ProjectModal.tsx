import { useEffect } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { GlassButton } from "@/components/liquid-glass/glass-button";
import { ProjectProcessSVG } from "@/components/Illustrations";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Tarjeta sólida y limpia (sin glass en tarjetas) */}
      <div className="clean-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span
              className="inline-block rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold"
              style={{ backgroundColor: "var(--accent-soft)", color: "var(--accent)" }}
            >
              {project.categoryLabel}
            </span>
            <h3 id="modal-project-title" className="mt-1.5 text-xl font-extrabold sm:text-2xl" style={{ color: "var(--ink)" }}>
              {project.title}
            </h3>
          </div>
          <GlassButton
            size="sm"
            material="clear"
            tint={0.45}
            aria-label="Cerrar detalle"
            onClick={onClose}
            className="w-9 !px-0"
          >
            <X className="size-4" />
          </GlassButton>
        </div>

        <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
          {project.description}
        </p>

        <div
          className="mt-3 flex justify-center rounded-2xl p-2.5"
          style={{ backgroundColor: "var(--surface-soft)", border: "1px solid var(--border)" }}
        >
          <div className="w-full max-w-[490px]">
            <ProjectProcessSVG title={project.title} />
          </div>
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl p-3.5" style={{ backgroundColor: "var(--surface-soft)" }}>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wide" style={{ color: "var(--accent)" }}>
              Decisión de diseño
            </p>
            <p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
              {project.designNote}
            </p>
          </div>
          <div className="rounded-2xl p-3.5" style={{ backgroundColor: "var(--surface-soft)" }}>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wide" style={{ color: "var(--emerald)" }}>
              Enfoque técnico
            </p>
            <p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
              {project.techNote}
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full px-2.5 py-1 font-mono text-[11px] font-medium"
                style={{
                  backgroundColor: "var(--surface-soft)",
                  color: "var(--ink-secondary)",
                  border: "1px solid var(--border)",
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <GlassButton
              asChild
              size="md"
              material="tinted"
              icon={<ArrowUpRight className="size-4" />}
              className="bg-blue-600 text-white"
            >
              <a href={project.repoUrl} target="_blank" rel="noreferrer">
                Ver en GitHub
              </a>
            </GlassButton>
          </div>
        </div>
      </div>
    </div>
  );
}
