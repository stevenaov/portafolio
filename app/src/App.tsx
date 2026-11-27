import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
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
import { HeroArcShowcase } from "@/components/HeroArcShowcase";
import { ProjectArtSVG, StevenPortraitSVG } from "@/components/Illustrations";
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

const MARQUEE_ITEMS = [
  "Diseño de Interfaces",
  "React 19 + TypeScript",
  "Design Systems",
  "Microinteracciones 165Hz",
  "Inteligencia Artificial",
  "SVG & Motion Craft",
  "Accesibilidad WCAG",
  "Prototipado en Figma",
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

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [formNotice, setFormNotice] = useState<{ type: "error" | "ok"; text: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("steven-portfolio-theme", theme);
    } catch (_) {}
  }, [theme]);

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
          if (entry.isIntersecting) setActiveSection(entry.target.id);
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

  const handleOpenProjectById = (projectId: string) => {
    const found = PROJECTS.find((p) => p.id === projectId);
    if (found) setSelectedProject(found);
  };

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
      text: `¡Gracias, ${name.trim()}! Mensaje listo (demo). También puedes escribirme a ${PROFILE.email}.`,
    });
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="relative min-h-screen">
      {/* Barra de progreso superior GPU-only */}
      <div ref={progressBarRef} className="scroll-progress-bar" style={{ transform: "scaleX(0)" }} />

      {/* =====================================================================
          NAVBAR FLOTANTE UNIFICADA — Limpia sobre cualquier sección al hacer scroll
          ===================================================================== */}
      <header className="sticky top-0 z-30 px-4 pt-3 sm:px-6">
        <div
          className="mx-auto flex max-w-5xl items-center justify-between rounded-full border px-2.5 py-1.5 shadow-sm backdrop-blur-md"
          style={{
            backgroundColor: "var(--nav-pill-bg)",
            borderColor: "var(--border)",
          }}
        >
          {/* Marca minimalista */}
          <a
            href="#inicio"
            className="flex items-center gap-2 pl-1 font-display text-[16px] font-extrabold tracking-tight"
            style={{ color: "var(--ink)" }}
          >
            <span
              className="flex size-7 items-center justify-center rounded-full text-xs font-extrabold text-white"
              style={{ backgroundColor: "var(--obsidian)" }}
            >
              S
            </span>
            <span>
              Steven<span style={{ color: "var(--accent)" }}>.</span>
            </span>
          </a>

          {/* Enlaces centrales */}
          <nav aria-label="Navegación principal" className="hidden items-center gap-0.5 md:flex">
            {NAV_LINKS.map((item) => {
              const active = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="rounded-full px-3.5 py-1.5 text-[13px] font-medium"
                  style={{
                    color: active ? "var(--ink)" : "var(--ink-secondary)",
                    backgroundColor: active ? "var(--surface-soft)" : "transparent",
                    fontWeight: active ? 600 : 500,
                  }}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Acciones derechas en Liquid Glass */}
          <div className="flex items-center gap-2">
            <GlassButtonGroup aria-label="Utilidades" size="sm" material="clear" tint={0.42}>
              <GlassButtonGroupItem
                aria-label="Abrir modo dibujo"
                aria-pressed={doodleOpen}
                onClick={() => setDoodleOpen((v) => !v)}
                className="!px-2.5"
              >
                <PenTool className="size-3.5" />
                <span className="hidden lg:inline">Dibujar</span>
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

            <div className="hidden sm:block">
              <GlassButton
                asChild
                size="sm"
                material="tinted"
                icon={<ArrowUpRight className="size-3.5" />}
                className="bg-slate-950 text-white dark:bg-blue-600 dark:text-white"
              >
                <a href="#contacto">Hablemos</a>
              </GlassButton>
            </div>

            <button
              type="button"
              aria-label="Abrir menú"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="inline-flex size-8 items-center justify-center rounded-full border md:hidden"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border-strong)",
                color: "var(--ink)",
              }}
            >
              {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Navegación móvil"
            className="mx-auto mt-2 max-w-5xl rounded-2xl border p-2 shadow-lg md:hidden"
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

      {/* =====================================================================
          01 · INICIO — Hero Editorial Centrado + Arco 3D Interactivo (1366x690)
          ===================================================================== */}
      <section
        id="inicio"
        className="portfolio-section relative mx-auto flex max-w-6xl flex-col items-center justify-center px-4 pt-6 pb-8 text-center sm:px-6 md:min-h-[600px] md:pt-8 md:pb-8"
      >
        <div aria-hidden="true" className="hero-aura" />

        {/* Sello circular giratorio sutil en esquina superior derecha (solo desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-7 right-8 hidden size-20 items-center justify-center opacity-60 lg:flex"
        >
          <svg viewBox="0 0 100 100" className="spin-stamp size-full">
            <defs>
              <path id="stampCircle" d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0" />
            </defs>
            <text
              fontFamily="JetBrains Mono, monospace"
              fontSize="7.8"
              fontWeight="600"
              letterSpacing="1.45"
              fill="var(--ink-muted)"
            >
              <textPath href="#stampCircle">DISEÑO UI · CÓDIGO · IA · STEVEN · </textPath>
            </text>
          </svg>
          <Sparkles className="absolute size-3.5" style={{ color: "var(--accent)" }} />
        </div>

        {/* Titular editorial de alto contraste: Sans geométrica + Serif itálica */}
        <p
          className="reveal font-mono text-[11px] font-semibold uppercase tracking-[0.18em]"
          style={{ color: "var(--accent)" }}
        >
          {PROFILE.name} · Diseño UI &amp; Desarrollo Frontend
        </p>

        <h1
          className="reveal mt-2.5 max-w-3xl text-[2.45rem] leading-[1.04] font-extrabold sm:text-[3.4rem] lg:text-[3.85rem]"
          style={{ color: "var(--ink)", ["--delay" as string]: "50ms" }}
        >
          Diseño interfaces{" "}
          <span className="font-editorial text-[1.12em] font-normal" style={{ color: "var(--accent)" }}>
            que cobran vida
          </span>{" "}
          con código e IA.
        </h1>

        <p
          className="reveal mt-3.5 max-w-xl text-[14.5px] leading-relaxed sm:text-[15.5px]"
          style={{ color: "var(--ink-secondary)", ["--delay" as string]: "100ms" }}
        >
          Desarrollador junior apasionado por la programación y la inteligencia artificial, con el{" "}
          <strong style={{ color: "var(--ink)" }}>diseño de interfaces</strong> como motor de cada detalle.
        </p>

        {/* Botones Liquid Glass centrados a 10px (se estiran y funden al arrastrarlos) */}
        <div
          className="reveal relative isolate mt-5 flex flex-wrap items-center justify-center gap-2.5"
          style={{ ["--delay" as string]: "150ms" }}
        >
          <GlassButton
            asChild
            size="lg"
            material="tinted"
            icon={<ArrowRight className="size-4" />}
            className="bg-slate-950 text-white dark:bg-blue-600 dark:text-white"
          >
            <a href="#proyectos">Ver proyectos</a>
          </GlassButton>

          <GlassButton
            size="lg"
            material="clear"
            tint={0.28}
            icon={<PenTool className="size-4" />}
            iconPosition="start"
            onClick={() => setDoodleOpen(true)}
          >
            Modo dibujo
          </GlassButton>
        </div>

        {/* Escenario curvo 3D con 5 vistas vivas del estudio */}
        <div className="reveal w-full" style={{ ["--delay" as string]: "200ms" }}>
          <HeroArcShowcase onSelectCard={handleOpenProjectById} />
        </div>
      </section>

      {/* Cinta editorial sutil de disciplinas */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-y py-3"
        style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
      >
        <div className="marquee-track items-center gap-8">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="flex items-center gap-8 font-mono text-[11.5px] font-medium uppercase tracking-[0.14em]"
              style={{ color: "var(--ink-muted)" }}
            >
              <span>{item}</span>
              <span className="size-1.5 rounded-full" style={{ backgroundColor: "var(--border-strong)" }} />
            </span>
          ))}
        </div>
      </div>

      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* ===================================================================
            02 · SOBRE MÍ — Manifiesto Editorial + Bento Asimétrico Contrastado
            =================================================================== */}
        <section id="sobre-mi" className="portfolio-section py-10 md:py-11">
          {/* Manifiesto centrado estilo editorial moderno con micro-íconos en línea */}
          <div className="reveal mx-auto mb-6 max-w-3xl text-center">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em]" style={{ color: "var(--accent)" }}>
              01 · Sobre mí
            </p>
            <h2
              className="mt-2 text-2xl leading-[1.18] font-extrabold sm:text-[2.15rem]"
              style={{ color: "var(--ink)" }}
            >
              Desarrollador junior enfocado en crear{" "}
              <span
                className="mx-1 inline-flex size-7 translate-y-1 items-center justify-center rounded-full text-white"
                style={{ backgroundColor: "var(--accent)" }}
              >
                <Palette className="size-3.5" />
              </span>{" "}
              interfaces{" "}
              <span className="font-editorial text-[1.14em]" style={{ color: "var(--ink-secondary)" }}>
                más claras
              </span>{" "}
              e{" "}
              <span
                className="mx-1 inline-flex size-7 translate-y-1 items-center justify-center rounded-full"
                style={{ backgroundColor: "var(--lime)", color: "var(--lime-ink)" }}
              >
                <Sparkles className="size-3.5" />
              </span>{" "}
              <span className="font-editorial text-[1.14em]" style={{ color: "var(--ink-secondary)" }}>
                inteligentes.
              </span>
            </h2>
          </div>

          {/* Bento asimétrico de 3 columnas (tarjetas sólidas limpias, SIN glass) */}
          <div className="grid gap-4 lg:grid-cols-[1fr_1.18fr_0.92fr]">
            {/* Columna 1: Tarjeta azul eléctrico con retrato ilustrado + tarjeta inferior limpia */}
            <div
              className="reveal relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-3xl p-4"
              style={{ backgroundColor: "var(--accent)" }}
            >
              <div className="flex items-center justify-between text-white">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider opacity-90">
                  {PROFILE.handle}
                </span>
                <span className="rounded-full bg-white/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold">
                  UI · IA
                </span>
              </div>

              <div className="mx-auto my-2 w-36 overflow-hidden rounded-2xl shadow-lg">
                <StevenPortraitSVG />
              </div>

              <div className="rounded-2xl p-3.5" style={{ backgroundColor: "var(--surface)" }}>
                <p className="font-display text-lg font-extrabold" style={{ color: "var(--ink)" }}>
                  {PROFILE.name}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                  Del boceto al navegador: interfaces claras, vivas y pensadas para personas reales.
                </p>
              </div>
            </div>

            {/* Columna 2: Historia editorial limpia */}
            <div
              className="reveal clean-card flex flex-col justify-between rounded-3xl p-5 sm:p-6"
              style={{ ["--delay" as string]: "65ms" }}
            >
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wide" style={{ color: "var(--ink-muted)" }}>
                  Filosofía de trabajo
                </p>
                <p className="mt-3 text-[15px] leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                  Empecé programando por curiosidad y me enamoré del instante en que un diseño cobra
                  vida en el navegador. Hoy uno{" "}
                  <strong style={{ color: "var(--ink)" }}>tipografía precisa</strong>,{" "}
                  <strong style={{ color: "var(--ink)" }}>código React/TypeScript</strong> y{" "}
                  <strong style={{ color: "var(--ink)" }}>herramientas de IA</strong> para construir
                  productos rápidos y memorables.
                </p>
              </div>

              <blockquote
                className="mt-4 rounded-2xl p-4 text-sm leading-relaxed font-medium"
                style={{ backgroundColor: "var(--surface-soft)", color: "var(--ink)" }}
              >
                “El código construye el puente y la IA abre caminos, pero el diseño es lo que hace
                que disfrutes cruzarlo.”
              </blockquote>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {["Diseño UI Primero", "Código Limpio", "IA Creativa", "165Hz Motion"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full px-3 py-1 font-mono text-[11px] font-medium"
                    style={{
                      backgroundColor: "var(--surface-soft)",
                      color: "var(--ink-secondary)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Columna 3: Par contrastado Lima + Obsidiana */}
            <div className="reveal flex flex-col gap-4" style={{ ["--delay" as string]: "130ms" }}>
              <div
                className="flex flex-1 flex-col justify-between rounded-3xl border p-5"
                style={{
                  backgroundColor: "var(--lime)",
                  borderColor: "rgba(26, 46, 5, 0.14)",
                  color: "var(--lime-ink)",
                }}
              >
                <p className="font-mono text-[11px] font-bold uppercase tracking-wide opacity-75">
                  Open Source · Lumina UI
                </p>
                <div className="my-2">
                  <p className="font-display text-4xl font-extrabold leading-none">24+</p>
                  <p className="mt-1.5 text-xs font-medium leading-relaxed opacity-85">
                    Componentes React + TypeScript estricto con design tokens puros y cero dependencias.
                  </p>
                </div>
              </div>

              <div
                className="flex items-center justify-between rounded-3xl border px-5 py-4"
                style={{
                  backgroundColor: "#0f172a",
                  borderColor: "rgba(148, 163, 184, 0.22)",
                  color: "#f8fafc",
                }}
              >
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-wider text-slate-400">
                    Disponibilidad
                  </p>
                  <p className="mt-0.5 font-display text-sm font-bold text-white">
                    Freelance &amp; Junior UI/Dev
                  </p>
                </div>
                <span className="font-display text-2xl font-extrabold text-blue-400">2026</span>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            03 · PROYECTOS — GlassTabs con lente deslizante + 1 GlassBadge
            =================================================================== */}
        <section id="proyectos" className="portfolio-section py-8 md:py-9">
          <div className="reveal mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em]" style={{ color: "var(--accent)" }}>
                02 · Proyectos seleccionados
              </p>
              <h2 className="mt-0.5 text-2xl font-extrabold sm:text-[1.9rem]" style={{ color: "var(--ink)" }}>
                Trabajo que une{" "}
                <span className="font-editorial text-[1.12em]" style={{ color: "var(--accent)" }}>
                  estética y precisión.
                </span>
              </h2>
            </div>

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
                className="reveal clean-card clean-card-hover relative flex flex-col justify-between rounded-3xl p-3.5"
                style={{ ["--delay" as string]: `${idx * 45}ms` }}
              >
                {/* Único GlassBadge de toda la página sobre su proyecto insignia real */}
                {project.id === "lumina-ui" && (
                  <GlassBadge className="absolute -top-2.5 right-4 z-10 bg-blue-600 text-white">
                    Live
                  </GlassBadge>
                )}

                <div>
                  <div
                    className="h-[106px] w-full overflow-hidden rounded-2xl"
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
                      <span className="font-mono text-[10.5px] font-semibold" style={{ color: "var(--accent)" }}>
                        · {project.categoryLabel}
                      </span>
                    </div>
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
                        className="rounded-full px-2.5 py-0.5 font-mono text-[10.5px]"
                        style={{
                          backgroundColor: "var(--surface-soft)",
                          color: "var(--ink-muted)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <GlassButton
                      size="sm"
                      material="clear"
                      tint={0.46}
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
            04 · HABILIDADES — Matriz limpia + Flujo de estudio
            =================================================================== */}
        <section id="habilidades" className="portfolio-section py-9 md:py-10">
          <div className="reveal mb-5 flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em]" style={{ color: "var(--accent)" }}>
                03 · Habilidades
              </p>
              <h2 className="mt-0.5 text-2xl font-extrabold sm:text-[1.9rem]" style={{ color: "var(--ink)" }}>
                Herramientas para crear{" "}
                <span className="font-editorial text-[1.12em]" style={{ color: "var(--accent)" }}>
                  con intención.
                </span>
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
                  style={{ ["--delay" as string]: `${gIdx * 60}ms` }}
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
                            className="h-full rounded-full"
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

          <div className="reveal clean-card mt-4 grid gap-3 rounded-3xl p-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step) => (
              <div key={step.num} className="flex items-start gap-3 rounded-2xl p-2">
                <span className="font-mono text-xs font-bold" style={{ color: "var(--accent)" }}>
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
        <section id="contacto" className="portfolio-section py-9 pb-14 md:py-10 md:pb-16">
          <div className="reveal mb-5 flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em]" style={{ color: "var(--accent)" }}>
                04 · Contacto
              </p>
              <h2 className="mt-0.5 text-2xl font-extrabold sm:text-[1.9rem]" style={{ color: "var(--ink)" }}>
                ¿Diseñamos algo{" "}
                <span className="font-editorial text-[1.12em]" style={{ color: "var(--accent)" }}>
                  memorable
                </span>{" "}
                juntos?
              </h2>
            </div>
            <p className="text-xs" style={{ color: "var(--ink-muted)" }}>
              Tip: prueba arrastrar los botones de vidrio o enviar un mensaje para ver la gota líquida.
            </p>
          </div>

          <div className="grid items-stretch gap-5 lg:grid-cols-[1.15fr_0.85fr]">
            <form
              onSubmit={(e) => e.preventDefault()}
              className="reveal clean-card rounded-3xl p-5 sm:p-6"
              noValidate
            >
              <h3 className="text-base font-bold" style={{ color: "var(--ink)" }}>
                Escríbeme directo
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
                  Cuéntame tu idea
                </label>
                <textarea
                  id="c-msg"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hola Steven, me encantaría colaborar en un proyecto..."
                  className="mt-1 w-full resize-none rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-blue-500"
                  style={{
                    backgroundColor: "var(--surface-soft)",
                    borderColor: "var(--border)",
                    color: "var(--ink)",
                  }}
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-4">
                <GlassActionButton
                  size="lg"
                  material="tinted"
                  className="bg-slate-950 text-white dark:bg-blue-600 dark:text-white"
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

            <div
              className="reveal clean-card flex flex-col justify-between rounded-3xl p-5 sm:p-6"
              style={{ ["--delay" as string]: "80ms" }}
            >
              <div>
                <h3 className="text-base font-bold" style={{ color: "var(--ink)" }}>
                  Canales directos
                </h3>
                <p className="mt-1 text-sm leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                  Abierto a prácticas, oportunidades junior en frontend/UI y colaboraciones con IA.
                </p>

                <div className="mt-4">
                  <GlassButtonGroup aria-label="Correo directo" size="md" material="clear" tint={0.5}>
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
                  <p
                    className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-wide"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    Redes &amp; Código
                  </p>
                  <GlassButtonGroup aria-label="Redes sociales" size="md" material="clear" tint={0.46}>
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
                <span className="font-mono">UI Craft · Liquid Glass</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <DoodleOverlay active={doodleOpen} onClose={() => setDoodleOpen(false)} />
    </div>
  );
}
