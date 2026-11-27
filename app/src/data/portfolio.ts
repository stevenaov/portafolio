/**
 * Datos editables del portafolio personal de Steven Ortiz (@stevenaov).
 * Edita este archivo si quieres actualizar tu correo, enlaces, proyectos o habilidades.
 */

export type ProjectCategory = "all" | "design" | "ai" | "systems";

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "all">;
  categoryLabel: string;
  description: string;
  tags: string[];
  demoUrl?: string;
  repoUrl: string;
  badgeText?: string;
  designNote: string;
  techNote: string;
  artType: "lumina" | "bosquejo" | "paleta" | "notamente";
}

export interface SkillItem {
  name: string;
  level: number;
  label: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  accent: "blue" | "coral" | "emerald";
  featured?: boolean;
  skills: SkillItem[];
}

export const PROFILE = {
  name: "Steven Ortiz",
  shortName: "Steven",
  handle: "@stevenaov",
  role: "Diseñador UI · Desarrollador Junior · Entusiasta de la IA",
  location: "Disponible para proyectos freelance y equipos remotos",
  email: "sortiz8362@utm.edu.ec",
  githubUrl: "https://github.com/stevenaov",
  linkedinUrl: "https://linkedin.com/in/steven-ejemplo",
  dribbbleUrl: "https://dribbble.com/steven-ejemplo",
  behanceUrl: "https://behance.net/steven-ejemplo",
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "lumina-ui",
    title: "Lumina UI",
    category: "systems",
    categoryLabel: "Design System",
    badgeText: "Open Source",
    description:
      "Librería de 24 componentes en React 18 y TypeScript estricto inspirada en Linear y Vercel, con tokens CSS puros y cero dependencias.",
    tags: ["React 18", "TypeScript", "Design Tokens"],
    repoUrl: "https://github.com/stevenaov/react-components-library",
    demoUrl: "https://github.com/stevenaov/react-components-library",
    designNote:
      "Cada componente prioriza precisión tipográfica, estados táctiles sutiles, contraste accesible en claro/oscuro y una galería interactiva para copiar código limpio.",
    techNote:
      "Construida con Vite 6, TypeScript en modo estricto y variables CSS sin runtime externo para mantener el bundle mínimo y rápido.",
    artType: "lumina",
  },
  {
    id: "bosquejo-ai",
    title: "BosquejoAI",
    category: "ai",
    categoryLabel: "IA + Diseño",
    description:
      "Convierte bocetos rápidos en componentes HTML y CSS accesibles respetando tu paleta de color y jerarquía visual.",
    tags: ["Visión IA", "UI Craft", "HTML/CSS"],
    repoUrl: "https://github.com/stevenaov",
    designNote:
      "Diseñé una interfaz de doble panel sin barras saturadas: a la izquierda bosquejas libremente y a la derecha ves la tarjeta viva con controles claros.",
    techNote:
      "Conecta un prompt estructurado de visión multimodal para detectar bloques, espaciados y generar tokens semánticos listos para copiar.",
    artType: "bosquejo",
  },
  {
    id: "paleta-viva",
    title: "PaletaViva",
    category: "design",
    categoryLabel: "Diseño UI/UX",
    description:
      "Explorador interactivo de paletas de color HSL y pares tipográficos con verificación de contraste WCAG en tiempo real.",
    tags: ["Color HSL", "Tipografía", "WCAG AAA"],
    repoUrl: "https://github.com/stevenaov",
    designNote:
      "En lugar de mostrar rectángulos planos, cada paleta se previsualiza sobre botones, titulares y tarjetas reales para evaluar equilibrio y legibilidad.",
    techNote:
      "Calcula luminancia relativa en el navegador a alta tasa de refresco y exporta variables CSS listas para pegar en cualquier proyecto.",
    artType: "paleta",
  },
  {
    id: "notamente",
    title: "NotaMente",
    category: "ai",
    categoryLabel: "IA + Web",
    description:
      "Espacio visual que resume apuntes extensos en mapas mentales interactivos en SVG y tarjetas de repaso rápido.",
    tags: ["IA Generativa", "SVG Dinámico", "UX"],
    repoUrl: "https://github.com/stevenaov",
    designNote:
      "Prioricé la calma cognitiva: máximo 4 ramas visibles a la vez, jerarquía limpia y animaciones suaves al explorar cada concepto.",
    techNote:
      "Transforma texto libre en un árbol JSON estructurado y genera curvas Bézier dinámicas en SVG con cero librerías de gráficas.",
    artType: "notamente",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "design",
    title: "Diseño UI/UX",
    subtitle: "Mi pasión principal",
    accent: "blue",
    featured: true,
    skills: [
      { name: "Diseño de Interfaces & Systems", level: 92, label: "Fuerte" },
      { name: "Figma & Prototipado Interactivo", level: 88, label: "Avanzado" },
      { name: "Motion UI & Microinteracciones", level: 86, label: "Avanzado" },
      { name: "Ilustración SVG & Accesibilidad", level: 84, label: "Sólido" },
    ],
  },
  {
    id: "code",
    title: "Programación Web",
    subtitle: "Del boceto al navegador",
    accent: "coral",
    skills: [
      { name: "HTML5 Semántico & CSS Moderno", level: 90, label: "Fuerte" },
      { name: "React, Vite & Componentes UI", level: 82, label: "Avanzado" },
      { name: "TypeScript & JavaScript ES6+", level: 80, label: "Sólido" },
      { name: "Git, GitHub & Optimización", level: 78, label: "Práctico" },
    ],
  },
  {
    id: "ai",
    title: "IA & Producto",
    subtitle: "Curiosidad + Experimentación",
    accent: "emerald",
    skills: [
      { name: "Prompt Design & Flujos UX IA", level: 86, label: "Sólido" },
      { name: "Integración de APIs de IA", level: 76, label: "Junior+" },
      { name: "Python para Experimentos IA", level: 72, label: "Creciendo" },
      { name: "Pensamiento de Producto", level: 84, label: "Sólido" },
    ],
  },
];

export const PROCESS_STEPS = [
  { num: "01", title: "Explorar", desc: "Entender a la persona y trazar ideas limpias." },
  { num: "02", title: "Sistematizar", desc: "Color, tipografía legible y jerarquía clara." },
  { num: "03", title: "Construir", desc: "Código semántico y fluido a 165Hz." },
  { num: "04", title: "Potenciar", desc: "Microdetalles vivos e IA con propósito." },
];
