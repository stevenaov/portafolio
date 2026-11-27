import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Github,
  Layers,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Palette,
  PenTool,
  Send,
  Sparkles,
  Sun,
  X,
} from "lucide-react";

import { GlassActionButton } from "@/components/liquid-glass/glass-action-button";
import { GlassBadge } from "@/components/liquid-glass/glass-badge";
import { GlassButton } from "@/components/liquid-glass/glass-button";
import {
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
  GlassButtonGroupText,
} from "@/components/liquid-glass/glass-button-group";
import { GlassTabs } from "@/components/liquid-glass/glass-tabs";

import { DoodleOverlay } from "@/components/DoodleOverlay";
import { HeroStudioSVG, ProjectArtSVG, StevenPortraitSVG } from "@/components/Illustrations";
import { ProjectModal } from "@/components/ProjectModal";
import {
  PROCESS_STEPS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";

const NAV_LINKS = [
  { id: "inicio", label: "Inicio" },
  { id: "sobre-mi", label: "Sobre mí" },
  { id: "proyectos", label: "Proyectos" },
  { id: "habilidades", label: "Habilidades" },
  { id: "contacto", label: "Contacto" },
];

const PROJECT_TABS: Array<{ value: ProjectCategory; label: string }> = [
  { value: "all", label: "Todos" },
  { value: "systems", label: "Sistemas" },
  { value: "design", label: "Diseño UI" },
  { value: "ai", label: "IA + Web" },
];

const ACCENT_MAP = {
  blue: { color: "var(--accent)", soft: "var(--accent-soft)" },
  coral: { color: "var(--coral)", soft: "var(--coral-soft)" },
  emerald: { color: "var(--emerald)", soft: "var(--emerald-soft)" },
} as const;

export default function App() {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof document !== "undefined") {
      return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    }
    return "light";
  });
  const [activeSection, setActiveSection] = useState("inicio");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [category, setCategory] = useState<ProjectCategory>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [doodleOpen, setDoodleOpen] = useState(false);

  // Estado del formulario de contacto y copiado de correo
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [formNotice, setFormNotice] = useState<{ type: "error" | "ok"; text: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const progressBarRef = useRef<HTMLDivElement | null>(null);

  // Sincronizar tema con <html data-theme="..."> para Tailwind dark: y Liquid Glass
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("steven-portfolio-theme", theme);
    } catch (_) {}
  }, [theme]);

  // Scroll progress bar GPU-only + sección activa + reveal suave (optimizado 165Hz)
  useEffect(() => {
    const revealEls = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    const sections = NAV_LINKS.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px" }
    );
    sections.forEach((sec) => sectionObserver.observe(sec));

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const pct = Math.min(1, Math.max(0, window.scrollY / max));
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${pct})`;
        }
        // Asegurar que elementos visibles tras saltos rápidos de scroll se muestren
        const vh = window.innerHeight;
        for (const el of revealEls) {
          if (!el.classList.contains("is-visible")) {
            const rect = el.getBoundingClientRect();
            if (rect.top < vh * 0.96) el.classList.add("is-visible");
          }
        }
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
      revealObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  const filteredProjects = useMemo(() => {
    if (category === "all") return PROJECTS;
    return PROJECTS.filter((p) => p.category === category);
  }, [category]);

  const handleCopyEmail = () => {
    setCopied(true);
    try {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(PROFILE.email).catch(() => {});
      } else {
        const ta = document.createElement("textarea");
        ta.value = PROFILE.email;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
    } catch (_) {}
    window.setTimeout(() => setCopied(false), 2200);
  };

  const handleSendMessage = async () => {
    if (!name.trim() || !email.trim() || !message.trim()) {
      setFormNotice({
        type: "error",
        text: "Completa tu nombre, correo y mensaje antes de enviarlo.",
      });
      throw new Error("Campos incompletos");
    }
    setFormNotice(null);
    await new Promise((resolve) => setTimeout(resolve, 950));
    setFormNotice({
      type: "ok",
      text: `¡Gracias, ${name.trim()}! Mensaje listo (demo local). También puedes escribirme directo a ${PROFILE.email}.`,
    });
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="relative min-h-screen">
      {/* Fondo atmosférico blanco apenitas azulado */}
      <div aria-hidden="true" className="page-backdrop" />

      {/* Barra de progreso GPU-only */}
      <div ref={progressBarRef} className="scroll-progress-bar" style={{ transform: "scaleX(0)" }} />

      {/* =====================================================================
          NAVBAR LIMPIA — Controles clave en un único cuerpo Liquid Glass
          ===================================================================== */}
      <header
        className="sticky top-0 z-30 border-b backdrop-blur-md"
        style={{
          backgroundColor: "var(--header-bg)",
          borderColor: "var(--border)",
        }}
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#inicio" className="flex items-center gap-2 font-display text-[17px] font-extrabold tracking-tight" style={{ color: "var(--ink)" }}>
            <span
              className="flex size-7 items-center justify-center rounded-lg text-xs font-extrabold text-white"
              style={{ backgroundColor: "var(--accent)" }}
            >
              S
            </span>
            <span>
              Steven<span style={{ color: "var(--accent)" }}>.ui</span>
            </span>
          </a>

          <nav aria-label="Navegación principal" className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((item) => {
              const active = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="rounded-full px-3.5 py-1.5 text-[13.5px] font-medium transition-colors"
                  style={{
                    color: active ? "var(--accent)" : "var(--ink-secondary)",
                    backgroundColor: active ? "var(--accent-soft)" : "transparent",
                  }}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Grupo unificado de controles en Liquid Glass */}
          <div className="flex items-center gap-2">
            <GlassButtonGroup aria-label="Acciones rápidas" size="sm" material="clear" tint={0.5}>
              <GlassButtonGroupItem
                aria-label="Abrir modo dibujo"
                aria-pressed={doodleOpen}
                onClick={() => setDoodleOpen((v) => !v)}
              >
                <PenTool className="size-3.5" />
                <span className="hidden sm:inline">Dibujar</span>
              </GlassButtonGroupItem>
              <GlassButtonGroupSeparator />
              <GlassButtonGroupItem
                aria-label={theme === "light" ? "Cambiar a tema oscuro" : "Cambiar a tema claro"}
                onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
                className="!px-2.5"
              >
                {theme === "light" ? <Moon className="size-3.5" /> : <Sun className="size-3.5" />}
              </GlassButtonGroupItem>
            </GlassButtonGroup>

            <button
              type="button"
              aria-label="Abrir menú"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="inline-flex size-8 items-center justify-center rounded-full border md:hidden"
              style={{ borderColor: "var(--border-strong)", color: "var(--ink)" }}
            >
              {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>

        {/* Menú móvil desplegable */}
        {mobileMenuOpen && (
          <nav
            aria-label="Navegación móvil"
            className="border-t px-4 py-3 md:hidden"
            style={{ backgroundColor: "var(--surface)", borderColor: "var(--border)" }}
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl px-3 py-2 text-sm font-medium"
                  style={{
                    color: activeSection === item.id ? "var(--accent)" : "var(--ink-secondary)",
                    backgroundColor: activeSection === item.id ? "var(--accent-soft)" : "transparent",
                  }}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* ===================================================================
            01 · INICIO (HERO) — Entra completa en pantalla (1366x690)
            =================================================================== */}
        <section
          id="inicio"
          className="portfolio-section flex min-h-[calc(100vh-3.75rem)] items-center py-8 md:min-h-[600px] md:py-10"
        >
          <div className="grid w-full items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
            {/* Columna izquierda: identidad + botones Liquid Glass con cohesión */}
            <div>
              <p
                className="reveal font-mono text-xs font-semibold uppercase tracking-[0.14em]"
                style={{ color: "var(--accent)" }}
              >
                {PROFILE.name} · {PROFILE.handle}
              </p>

              <h1
                className="reveal mt-3 text-[2.25rem] leading-[1.08] font-extrabold sm:text-[3rem] lg:text-[3.35rem]"
                style={{ color: "var(--ink)", ["--delay" as string]: "60ms" }}
              >
                Diseño interfaces claras que se sienten{" "}
                <span style={{ color: "var(--accent)" }}>vivas</span>.
              </h1>

              <p
                className="reveal mt-4 max-w-xl text-[15px] leading-relaxed sm:text-base"
                style={{ color: "var(--ink-secondary)", ["--delay" as string]: "120ms" }}
              >
                Soy desarrollador junior apasionado por la programación y la inteligencia artificial,
                pero <strong style={{ color: "var(--ink)" }}>el diseño de interfaces</strong> es lo que
                más disfruto: convertir ideas complejas en experiencias rápidas, legibles y memorables.
              </p>

              {/* Dos GlassButtons a 10px: al arrastrar uno hacia el otro se funden como gotas */}
              <div
                className="reveal relative isolate mt-6 flex flex-wrap items-center gap-2.5"
                style={{ ["--delay" as string]: "180ms" }}
              >
                <GlassButton
                  asChild
                  size="lg"
                  material="tinted"
                  icon={<ArrowRight className="size-4" />}
                  className="bg-blue-600 text-white"
                >
                  <a href="#proyectos">Ver proyectos</a>
                </GlassButton>

                <GlassButton
                  size="lg"
                  material="clear"
                  tint={0.34}
                  icon={<PenTool className="size-4" />}
                  iconPosition="start"
                  onClick={() => setDoodleOpen(true)}
                >
                  Dibujar en pantalla
                </GlassButton>
              </div>

              <p
                className="reveal mt-3.5 text-xs"
                style={{ color: "var(--ink-muted)", ["--delay" as string]: "220ms" }}
              >
                Tip interactivo: mantén presionado y arrastra los botones de vidrio para ver cómo se estiran y se fusionan.
              </p>

              {/* Mini métricas limpias (sin tarjetas anidadas) */}
              <div
                className="reveal mt-6 flex flex-wrap items-center gap-x-7 gap-y-2 border-t pt-4"
                style={{ borderColor: "var(--border)", ["--delay" as string]: "260ms" }}
              >
                <div>
                  <span className="font-display text-lg font-extrabold" style={{ color: "var(--ink)" }}>
                    UI / UX
                  </span>
                  <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
                    Pasión principal
                  </p>
                </div>
                <div>
                  <span className="font-display text-lg font-extrabold" style={{ color: "var(--ink)" }}>
                    React + TS
                  </span>
                  <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
                    Código limpio
                  </p>
                </div>
                <div>
                  <span className="font-display text-lg font-extrabold" style={{ color: "var(--ink)" }}>
                    IA Aplicada
                  </span>
                  <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
                    Prototipado veloz
                  </p>
                </div>
              </div>
            </div>

            {/* Columna derecha: tarjeta limpia sólida + UN único GlassBadge en la esquina */}
            <div className="reveal relative" style={{ ["--delay" as string]: "140ms" }}>
              <div className="clean-card relative rounded-3xl p-4 sm:p-5">
                <GlassBadge className="absolute -top-2.5 -right-2.5 bg-blue-600 text-white">
                  Live
                </GlassBadge>
                <HeroStudioSVG />
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            02 · SOBRE MÍ — Tarjetas limpias (sin glass en tarjetas)
            =================================================================== */}
        <section id="sobre-mi" className="portfolio-section py-10 md:py-12">
          <div className="reveal mb-5 flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: "var(--accent)" }}>
                01 · Sobre mí
              </p>
              <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl" style={{ color: "var(--ink)" }}>
                Diseñador en el alma, desarrollador en acción.
              </h2>
            </div>
            <p className="text-sm" style={{ color: "var(--ink-muted)" }}>
              {PROFILE.location}
            </p>
          </div>

          <div className="grid items-stretch gap-5 lg:grid-cols-[290px_1fr]">
            {/* Retrato en tarjeta limpia */}
            <div className="reveal clean-card flex flex-col justify-between rounded-3xl p-4">
              <StevenPortraitSVG />
              <div className="mt-3 px-1">
                <p className="font-display text-base font-bold" style={{ color: "var(--ink)" }}>
                  {PROFILE.name}
                </p>
                <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
                  Del boceto al navegador · 165Hz craft
                </p>
              </div>
            </div>

            {/* Bio + 3 pilares en tarjeta limpia */}
            <div className="reveal clean-card flex flex-col justify-between rounded-3xl p-5 sm:p-6" style={{ ["--delay" as string]: "80ms" }}>
              <div>
                <p className="text-[15px] leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                  Empecé programando por curiosidad y me atrapó el momento exacto en el que una
                  interfaz cobra vida en pantalla. Hoy combino{" "}
                  <strong style={{ color: "var(--ink)" }}>sistemas de diseño claros</strong>,{" "}
                  <strong style={{ color: "var(--ink)" }}>desarrollo frontend moderno</strong> y{" "}
                  <strong style={{ color: "var(--ink)" }}>herramientas de IA</strong> para crear
                  productos digitales con intención en cada píxel.
                </p>

                <blockquote
                  className="mt-4 rounded-2xl border-l-4 px-4 py-3 text-sm font-medium italic"
                  style={{
                    backgroundColor: "var(--surface-soft)",
                    borderLeftColor: "var(--accent)",
                    color: "var(--ink)",
                  }}
                >
                  “El código construye el puente y la IA abre caminos, pero el diseño es lo que hace
                  que las personas disfruten cruzarlo.”
                </blockquote>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl p-3.5" style={{ backgroundColor: "var(--surface-soft)" }}>
                  <Palette className="size-4" style={{ color: "var(--accent)" }} />
                  <h3 className="mt-2 text-sm font-bold" style={{ color: "var(--ink)" }}>
                    Diseño primero
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                    Jerarquía clara, tipografía legible y foco en la experiencia humana.
                  </p>
                </div>

                <div className="rounded-2xl p-3.5" style={{ backgroundColor: "var(--surface-soft)" }}>
                  <Code2 className="size-4" style={{ color: "var(--coral)" }} />
                  <h3 className="mt-2 text-sm font-bold" style={{ color: "var(--ink)" }}>
                    Código expresivo
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                    React, TypeScript y CSS preciso con animaciones fluidas y accesibles.
                  </p>
                </div>

                <div className="rounded-2xl p-3.5" style={{ backgroundColor: "var(--surface-soft)" }}>
                  <Sparkles className="size-4" style={{ color: "var(--emerald)" }} />
                  <h3 className="mt-2 text-sm font-bold" style={{ color: "var(--ink)" }}>
                    IA como aliado
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                    Acelero prototipos, exploro ideas y construyo flujos útiles con IA.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            03 · PROYECTOS — GlassTabs para filtrar + tarjetas sólidas + GlassButton CTA
            =================================================================== */}
        <section id="proyectos" className="portfolio-section py-7 md:py-8">
          <div className="reveal mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: "var(--accent)" }}>
                02 · Proyectos destacados
              </p>
              <h2 className="mt-0.5 text-2xl font-extrabold sm:text-[1.75rem]" style={{ color: "var(--ink)" }}>
                Donde el diseño se encuentra con el código.
              </h2>
            </div>

            {/* Filtro con lente deslizante real de Liquid Glass */}
            <GlassTabs
              aria-label="Filtrar proyectos por categoría"
              size="md"
              value={category}
              onValueChange={(val) => setCategory(val as ProjectCategory)}
              options={PROJECT_TABS}
            />
          </div>

          <div className="grid gap-3.5 md:grid-cols-2">
            {filteredProjects.map((project, idx) => (
              <article
                key={project.id}
                className="reveal clean-card clean-card-hover flex flex-col justify-between overflow-hidden rounded-3xl p-3.5"
                style={{ ["--delay" as string]: `${idx * 50}ms` }}
              >
                <div>
                  <div
                    className="h-[104px] w-full overflow-hidden rounded-2xl"
                    style={{
                      backgroundColor: "var(--svg-soft-bg)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    <ProjectArtSVG type={project.artType} />
                  </div>

                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <h3 className="text-[16.5px] font-extrabold" style={{ color: "var(--ink)" }}>
                        {project.title}
                      </h3>
                      <span
                        className="font-mono text-[10.5px] font-semibold"
                        style={{ color: "var(--accent)" }}
                      >
                        · {project.categoryLabel}
                      </span>
                    </div>
                    {project.badgeText && (
                      <span
                        className="rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold"
                        style={{ backgroundColor: "var(--emerald-soft)", color: "var(--emerald)" }}
                      >
                        {project.badgeText}
                      </span>
                    )}
                  </div>

                  <p className="mt-1 line-clamp-2 text-[13px] leading-snug" style={{ color: "var(--ink-secondary)" }}>
                    {project.description}
                  </p>
                </div>

                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full px-2 py-0.5 font-mono text-[10.5px]"
                        style={{
                          backgroundColor: "var(--surface-soft)",
                          color: "var(--ink-muted)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Botón selectivo en Liquid Glass sobre tarjeta sólida */}
                  <div className="flex items-center gap-2">
                    <GlassButton
                      size="sm"
                      material="clear"
                      tint={0.48}
                      onClick={() => setSelectedProject(project)}
                    >
                      Ver detalle
                    </GlassButton>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Abrir repositorio de ${project.title}`}
                      className="inline-flex size-8 items-center justify-center rounded-full border transition-colors hover:border-blue-500"
                      style={{ borderColor: "var(--border-strong)", color: "var(--ink-secondary)" }}
                    >
                      <ArrowUpRight className="size-4" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ===================================================================
            04 · HABILIDADES — Tarjetas limpias y lectura cristalina
            =================================================================== */}
        <section id="habilidades" className="portfolio-section py-10 md:py-12">
          <div className="reveal mb-5 flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: "var(--accent)" }}>
                03 · Habilidades
              </p>
              <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl" style={{ color: "var(--ink)" }}>
                Mi estuche de herramientas digitales.
              </h2>
            </div>
            <p className="text-sm" style={{ color: "var(--ink-muted)" }}>
              Diseño UI primero · Código limpio · IA práctica
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {SKILL_GROUPS.map((group, gIdx) => {
              const tone = ACCENT_MAP[group.accent];
              return (
                <div
                  key={group.id}
                  className="reveal clean-card rounded-3xl p-5"
                  style={{ ["--delay" as string]: `${gIdx * 65}ms` }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base font-extrabold" style={{ color: "var(--ink)" }}>
                        {group.title}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium" style={{ color: tone.color }}>
                        {group.subtitle}
                      </p>
                    </div>
                    <span
                      className="flex size-8 items-center justify-center rounded-xl"
                      style={{ backgroundColor: tone.soft, color: tone.color }}
                    >
                      {group.id === "design" ? (
                        <Palette className="size-4" />
                      ) : group.id === "code" ? (
                        <Layers className="size-4" />
                      ) : (
                        <Sparkles className="size-4" />
                      )}
                    </span>
                  </div>

                  <div className="mt-4 space-y-3">
                    {group.skills.map((skill) => (
                      <div key={skill.name}>
                        <div className="flex items-baseline justify-between gap-2 text-xs">
                          <span className="font-medium" style={{ color: "var(--ink)" }}>
                            {skill.name}
                          </span>
                          <span className="font-mono text-[11px]" style={{ color: "var(--ink-muted)" }}>
                            {skill.level}%
                          </span>
                        </div>
                        <div
                          className="mt-1.5 h-2 w-full overflow-hidden rounded-full"
                          style={{ backgroundColor: "var(--surface-soft)" }}
                        >
                          <div
                            className="h-full rounded-full transition-transform duration-700"
                            style={{
                              width: `${skill.level}%`,
                              backgroundColor: tone.color,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Flujo de trabajo compacto en 4 pasos */}
          <div className="reveal clean-card mt-4 grid gap-3 rounded-3xl p-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step) => (
              <div key={step.num} className="flex items-start gap-3 rounded-2xl p-2">
                <span
                  className="font-mono text-xs font-bold"
                  style={{ color: "var(--accent)" }}
                >
                  {step.num}
                </span>
                <div>
                  <p className="font-display text-sm font-bold" style={{ color: "var(--ink)" }}>
                    {step.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===================================================================
            05 · CONTACTO — GlassActionButton (gota líquida) + GlassButtonGroup
            =================================================================== */}
        <section id="contacto" className="portfolio-section py-10 pb-14 md:py-12 md:pb-16">
          <div className="reveal mb-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: "var(--accent)" }}>
              04 · Contacto
            </p>
            <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl" style={{ color: "var(--ink)" }}>
              ¿Construimos algo memorable juntos?
            </h2>
          </div>

          <div className="grid items-stretch gap-5 lg:grid-cols-[1.15fr_0.85fr]">
            {/* Formulario en tarjeta limpia + botón principal GlassActionButton */}
            <form
              onSubmit={(e) => e.preventDefault()}
              className="reveal clean-card rounded-3xl p-5 sm:p-6"
              noValidate
            >
              <h3 className="text-base font-bold" style={{ color: "var(--ink)" }}>
                Envíame un mensaje
              </h3>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className="block text-xs font-medium" style={{ color: "var(--ink-secondary)" }}>
                    Tu nombre
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej. Camila Rojas"
                    className="mt-1 w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-blue-500"
                    style={{
                      backgroundColor: "var(--surface-soft)",
                      borderColor: "var(--border)",
                      color: "var(--ink)",
                    }}
                  />
                </div>
                <div>
                  <label htmlFor="c-email" className="block text-xs font-medium" style={{ color: "var(--ink-secondary)" }}>
                    Tu correo
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="camila@estudio.dev"
                    className="mt-1 w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-blue-500"
                    style={{
                      backgroundColor: "var(--surface-soft)",
                      borderColor: "var(--border)",
                      color: "var(--ink)",
                    }}
                  />
                </div>
              </div>

              <div className="mt-3">
                <label htmlFor="c-msg" className="block text-xs font-medium" style={{ color: "var(--ink-secondary)" }}>
                  Cuéntame tu idea o proyecto
                </label>
                <textarea
                  id="c-msg"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hola Steven, me encantaría colaborar en una interfaz..."
                  className="mt-1 w-full resize-none rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-blue-500"
                  style={{
                    backgroundColor: "var(--surface-soft)",
                    borderColor: "var(--border)",
                    color: "var(--ink)",
                  }}
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-4">
                {/* Único GlassActionButton de la pantalla: su gota de flecha se funde al enviar */}
                <GlassActionButton
                  size="lg"
                  material="tinted"
                  className="bg-blue-600 text-white"
                  icon={<Send className="size-4" />}
                  pendingLabel="Enviando"
                  successLabel="Enviado"
                  resetAfter={3200}
                  onAction={handleSendMessage}
                  onActionError={() => {}}
                >
                  Enviar mensaje
                </GlassActionButton>

                {formNotice && (
                  <p
                    role="status"
                    className="text-xs font-medium"
                    style={{ color: formNotice.type === "error" ? "var(--coral)" : "var(--emerald)" }}
                  >
                    {formNotice.text}
                  </p>
                )}
              </div>
            </form>

            {/* Tarjeta limpia derecha: correo con GlassButtonGroup + redes en GlassButtonGroup */}
            <div className="reveal clean-card flex flex-col justify-between rounded-3xl p-5 sm:p-6" style={{ ["--delay" as string]: "80ms" }}>
              <div>
                <h3 className="text-base font-bold" style={{ color: "var(--ink)" }}>
                  Contacto directo
                </h3>
                <p className="mt-1 text-sm leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                  Abierto a prácticas, roles junior frontend/UI y colaboraciones creativas con diseño e IA.
                </p>

                <div className="mt-4">
                  <GlassButtonGroup aria-label="Correo directo" size="md" material="clear" tint={0.55}>
                    <GlassButtonGroupText>
                      <Mail className="size-3.5" />
                      <span className="font-mono text-xs">{PROFILE.email}</span>
                    </GlassButtonGroupText>
                    <GlassButtonGroupSeparator />
                    <GlassButtonGroupItem onClick={handleCopyEmail}>
                      {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
                      <span>{copied ? "Copiado" : "Copiar"}</span>
                    </GlassButtonGroupItem>
                  </GlassButtonGroup>
                </div>

                <div className="mt-5">
                  <p className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-wide" style={{ color: "var(--ink-muted)" }}>
                    Encuéntrame en
                  </p>
                  <GlassButtonGroup aria-label="Redes sociales" size="md" material="clear" tint={0.5}>
                    <GlassButtonGroupItem asChild>
                      <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer">
                        <Github className="size-4" />
                        <span>GitHub</span>
                      </a>
                    </GlassButtonGroupItem>
                    <GlassButtonGroupSeparator />
                    <GlassButtonGroupItem asChild>
                      <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer">
                        <Linkedin className="size-4" />
                        <span>LinkedIn</span>
                      </a>
                    </GlassButtonGroupItem>
                    <GlassButtonGroupSeparator />
                    <GlassButtonGroupItem asChild>
                      <a href={PROFILE.dribbbleUrl} target="_blank" rel="noreferrer">
                        <ArrowUpRight className="size-4" />
                        <span>Dribbble</span>
                      </a>
                    </GlassButtonGroupItem>
                  </GlassButtonGroup>
                </div>
              </div>

              <div
                className="mt-6 flex items-center justify-between border-t pt-4 text-xs"
                style={{ borderColor: "var(--border)", color: "var(--ink-muted)" }}
              >
                <span>© {new Date().getFullYear()} {PROFILE.name}</span>
                <span className="font-mono">Liquid Glass · React 19</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Modal de detalle de proyecto */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      {/* Modo Garabato montado bajo demanda */}
      <DoodleOverlay active={doodleOpen} onClose={() => setDoodleOpen(false)} />
    </div>
  );
}
