import type { CSSProperties } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";

interface HeroArcShowcaseProps {
  onSelectCard: (projectId: string) => void;
}

/**
 * Escenario curvo en perspectiva 3D con 5 vistas vivas del estudio de Steven.
 * 100% original: tarjetas sólidas con hover elástico GPU-only a 165Hz.
 */
export function HeroArcShowcase({ onSelectCard }: HeroArcShowcaseProps) {
  return (
    <div className="arc-stage relative mx-auto mt-6 w-full max-w-5xl px-2">
      <div className="grid grid-cols-2 items-center gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-3.5">
        {/* 1. Extremo izquierdo: Sistema de color & contraste */}
        <button
          type="button"
          onClick={() => onSelectCard("paleta-viva")}
          className="arc-card clean-card hidden h-[178px] cursor-pointer flex-col justify-between rounded-2xl p-3.5 text-left lg:flex"
          style={{ ["--arc-rest" as string]: "rotateY(18deg) translateY(14px) scale(0.95)" } as CSSProperties}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold uppercase" style={{ color: "var(--ink-muted)" }}>
              PaletaViva
            </span>
            <ArrowUpRight className="size-3.5" style={{ color: "var(--ink-muted)" }} />
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            <span className="h-12 rounded-lg" style={{ backgroundColor: "var(--accent)" }} />
            <span className="h-12 rounded-lg" style={{ backgroundColor: "var(--coral)" }} />
            <span className="h-12 rounded-lg" style={{ backgroundColor: "var(--emerald)" }} />
          </div>
          <div>
            <p className="font-display text-xs font-bold" style={{ color: "var(--ink)" }}>
              Contraste AAA
            </p>
            <p className="text-[11px]" style={{ color: "var(--ink-muted)" }}>
              Tokens HSL vivos
            </p>
          </div>
        </button>

        {/* 2. Izquierda interior: Curva Bézier -> Código */}
        <button
          type="button"
          onClick={() => onSelectCard("bosquejo-ai")}
          className="arc-card clean-card flex h-[178px] cursor-pointer flex-col justify-between rounded-2xl p-3.5 text-left sm:h-[182px]"
          style={{ ["--arc-rest" as string]: "rotateY(9deg) translateY(5px) scale(0.98)" } as CSSProperties}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold uppercase" style={{ color: "var(--accent)" }}>
              BosquejoAI
            </span>
            <span className="size-2 rounded-full" style={{ backgroundColor: "var(--emerald)" }} />
          </div>
          <svg viewBox="0 0 150 64" fill="none" className="w-full" aria-hidden="true">
            <rect width="150" height="64" rx="10" fill="var(--surface-soft)" />
            <path d="M 18 48 C 46 12, 92 54, 130 18" stroke="var(--accent)" strokeWidth="2.8" strokeLinecap="round" />
            <line x1="18" y1="48" x2="48" y2="14" stroke="var(--coral)" strokeWidth="1.2" strokeDasharray="3 3" />
            <circle cx="48" cy="14" r="3.5" fill="var(--surface)" stroke="var(--coral)" strokeWidth="1.6" />
            <rect x="14" y="44" width="7" height="7" rx="1.5" fill="var(--accent)" />
            <rect x="126" y="14" width="7" height="7" rx="1.5" fill="var(--accent)" />
          </svg>
          <div>
            <p className="font-display text-xs font-bold" style={{ color: "var(--ink)" }}>
              Boceto a HTML
            </p>
            <p className="text-[11px]" style={{ color: "var(--ink-muted)" }}>
              Visión IA + CSS
            </p>
          </div>
        </button>

        {/* 3. Centro protagonista: Lumina UI en obsidiana de alto contraste (primera en móvil) */}
        <button
          type="button"
          onClick={() => onSelectCard("lumina-ui")}
          className="arc-card order-first col-span-2 flex h-[176px] cursor-pointer flex-col justify-between rounded-2xl border p-4 text-left shadow-xl sm:order-none sm:col-span-1 sm:h-[192px]"
          style={
            {
              backgroundColor: "#0f172a",
              borderColor: "rgba(148, 163, 184, 0.25)",
              color: "#f8fafc",
              ["--arc-rest" as string]: "translateY(-4px) scale(1.02)",
            } as CSSProperties
          }
        >
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-blue-500/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-blue-300">
              Lumina UI
            </span>
            <span className="font-mono text-[10px] text-emerald-300">24 comps</span>
          </div>

          <div className="space-y-2 rounded-xl bg-white/[0.06] p-2.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-slate-300">Strict TS</span>
              <span className="inline-flex h-4 w-8 items-center justify-end rounded-full bg-emerald-400 p-0.5">
                <span className="size-3 rounded-full bg-slate-950" />
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-4/5 rounded-full bg-blue-400" />
            </div>
          </div>

          <div className="flex items-end justify-between">
            <div>
              <p className="font-display text-sm font-extrabold text-white">Design System</p>
              <p className="text-[11px] text-slate-400">React 18 · 0 deps</p>
            </div>
            <ArrowUpRight className="size-4 text-blue-300" />
          </div>
        </button>

        {/* 4. Derecha interior: NotaMente IA */}
        <button
          type="button"
          onClick={() => onSelectCard("notamente")}
          className="arc-card clean-card flex h-[182px] cursor-pointer flex-col justify-between rounded-2xl p-3.5 text-left"
          style={{ ["--arc-rest" as string]: "rotateY(-9deg) translateY(5px) scale(0.98)" } as CSSProperties}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold uppercase" style={{ color: "var(--emerald)" }}>
              NotaMente
            </span>
            <Sparkles className="size-3.5" style={{ color: "var(--emerald)" }} />
          </div>
          <svg viewBox="0 0 150 64" fill="none" className="w-full" aria-hidden="true">
            <rect width="150" height="64" rx="10" fill="var(--surface-soft)" />
            <path d="M 75 32 Q 46 14 28 18 M 75 32 Q 46 50 28 46 M 75 32 Q 104 14 122 18 M 75 32 Q 104 50 122 46" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
            <rect x="52" y="21" width="46" height="22" rx="11" fill="var(--accent)" />
            <text x="75" y="35" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="9.5" fontWeight="700" fill="#fff">
              IA Map
            </text>
            <circle cx="26" cy="18" r="5" fill="var(--coral)" />
            <circle cx="26" cy="46" r="5" fill="var(--emerald)" />
            <circle cx="124" cy="18" r="5" fill="var(--amber)" />
            <circle cx="124" cy="46" r="5" fill="var(--accent-sky)" />
          </svg>
          <div>
            <p className="font-display text-xs font-bold" style={{ color: "var(--ink)" }}>
              Mapas SVG + IA
            </p>
            <p className="text-[11px]" style={{ color: "var(--ink-muted)" }}>
              Apuntes visuales
            </p>
          </div>
        </button>

        {/* 5. Extremo derecho: Acento vibrante Lima/Menta de enfoque 165Hz */}
        <a
          href="#habilidades"
          className="arc-card hidden h-[178px] flex-col justify-between rounded-2xl border p-3.5 text-left lg:flex"
          style={
            {
              backgroundColor: "var(--lime)",
              borderColor: "rgba(26, 46, 5, 0.14)",
              color: "var(--lime-ink)",
              ["--arc-rest" as string]: "rotateY(-18deg) translateY(14px) scale(0.95)",
            } as CSSProperties
          }
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-bold uppercase opacity-75">Craft</span>
            <ArrowUpRight className="size-3.5" />
          </div>
          <div>
            <p className="font-display text-3xl font-extrabold leading-none">165Hz</p>
            <p className="mt-1 text-[11px] font-medium leading-snug opacity-80">
              Animaciones fluidas pensadas para sentirse instantáneas.
            </p>
          </div>
          <span className="font-mono text-[10px] font-bold uppercase opacity-75">UI · React · IA</span>
        </a>
      </div>
    </div>
  );
}
