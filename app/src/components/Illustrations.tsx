import type { ProjectItem } from "@/data/portfolio";

/** Escena ilustrada del Hero: curva Bézier de diseño transformándose en UI viva + compañero IA */
export function HeroStudioSVG() {
  return (
    <svg
      viewBox="0 0 460 330"
      fill="none"
      className="h-auto w-full select-none"
      role="img"
      aria-label="Ilustración interactiva de diseño UI transformándose en código e inteligencia artificial"
    >
      {/* Fondo atmosférico suave dentro del lienzo */}
      <ellipse cx="145" cy="175" rx="115" ry="96" fill="var(--accent)" opacity="0.09" />
      <ellipse cx="325" cy="145" rx="110" ry="92" fill="var(--coral)" opacity="0.08" />
      <ellipse cx="260" cy="245" rx="95" ry="62" fill="var(--emerald)" opacity="0.08" />

      {/* Hoja izquierda: Mesa de boceto y curva Bézier */}
      <g transform="translate(26, 62) rotate(-3)">
        <rect
          x="0"
          y="0"
          width="176"
          height="194"
          rx="16"
          fill="var(--svg-card-bg)"
          stroke="var(--border-strong)"
          strokeWidth="1.6"
        />
        <circle cx="18" cy="18" r="3.5" fill="var(--coral)" />
        <circle cx="30" cy="18" r="3.5" fill="var(--amber)" />
        <circle cx="42" cy="18" r="3.5" fill="var(--emerald)" />
        <text
          x="160"
          y="21"
          textAnchor="end"
          fontFamily="JetBrains Mono, monospace"
          fontSize="9.5"
          fontWeight="600"
          fill="var(--ink-muted)"
        >
          01 · boceto
        </text>
        <line x1="12" y1="30" x2="164" y2="30" stroke="var(--border)" strokeWidth="1.2" />

        {/* Área de curva Bézier */}
        <rect x="14" y="42" width="148" height="84" rx="10" fill="var(--svg-soft-bg)" />
        <path
          d="M 28 106 C 54 52, 108 112, 148 60"
          stroke="var(--accent)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <line x1="28" y1="106" x2="58" y2="56" stroke="var(--coral)" strokeWidth="1.4" strokeDasharray="3 3" />
        <circle cx="58" cy="56" r="4" fill="var(--svg-card-bg)" stroke="var(--coral)" strokeWidth="1.8" />
        <rect x="24" y="102" width="8" height="8" rx="2" fill="var(--accent)" />
        <rect x="144" y="56" width="8" height="8" rx="2" fill="var(--accent)" />

        {/* Jerarquía tipográfica */}
        <rect x="14" y="138" width="96" height="8" rx="4" fill="var(--ink)" opacity="0.82" />
        <rect x="14" y="153" width="132" height="6" rx="3" fill="var(--ink-muted)" opacity="0.38" />
        <rect x="14" y="168" width="70" height="16" rx="8" fill="var(--accent)" />
      </g>

      {/* Flecha animada que conecta el diseño con el producto */}
      <path
        className="anim-dash"
        d="M 192 162 Q 222 132 246 154"
        stroke="var(--accent)"
        strokeWidth="2.4"
        strokeDasharray="6 4"
        strokeLinecap="round"
      />
      <path
        d="M 240 146 L 249 156 L 236 160"
        stroke="var(--accent)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Hoja derecha: Interfaz moderna en vivo */}
      <g transform="translate(242, 76) rotate(2.5)">
        <rect
          x="0"
          y="0"
          width="186"
          height="196"
          rx="16"
          fill="var(--svg-card-bg)"
          stroke="var(--border-strong)"
          strokeWidth="1.6"
        />
        <circle cx="18" cy="18" r="3.5" fill="var(--coral)" />
        <circle cx="30" cy="18" r="3.5" fill="var(--amber)" />
        <circle cx="42" cy="18" r="3.5" fill="var(--emerald)" />
        <text
          x="170"
          y="21"
          textAnchor="end"
          fontFamily="JetBrains Mono, monospace"
          fontSize="9.5"
          fontWeight="600"
          fill="var(--accent)"
        >
          165Hz UI
        </text>
        <line x1="12" y1="30" x2="174" y2="30" stroke="var(--border)" strokeWidth="1.2" />

        {/* Tarjeta de componente interactivo */}
        <rect x="14" y="42" width="158" height="60" rx="11" fill="var(--svg-soft-bg)" />
        <rect x="24" y="54" width="66" height="8" rx="4" fill="var(--ink)" opacity="0.85" />
        <rect x="24" y="68" width="92" height="6" rx="3" fill="var(--ink-muted)" opacity="0.45" />
        <rect x="24" y="81" width="60" height="6" rx="3" fill="var(--accent)" opacity="0.75" />
        {/* Toggle switch */}
        <rect x="128" y="52" width="32" height="18" rx="9" fill="var(--emerald)" />
        <circle cx="151" cy="61" r="6" fill="#ffffff" />

        {/* Tokens de color */}
        <rect x="14" y="112" width="48" height="28" rx="8" fill="var(--accent)" />
        <rect x="69" y="112" width="48" height="28" rx="8" fill="var(--coral)" />
        <rect x="124" y="112" width="48" height="28" rx="8" fill="var(--emerald)" />

        {/* Etiqueta de código */}
        <rect
          x="14"
          y="152"
          width="158"
          height="28"
          rx="9"
          fill="var(--svg-soft-bg)"
          stroke="var(--border)"
          strokeWidth="1.2"
        />
        <text
          x="93"
          y="170"
          textAnchor="middle"
          fontFamily="JetBrains Mono, monospace"
          fontSize="10.5"
          fontWeight="600"
          fill="var(--ink)"
        >
          &lt;Design + AI /&gt;
        </text>
      </g>

      {/* Robotcito IA flotante (sutil y amigable) */}
      <g transform="translate(318, 12) rotate(5)">
        <g className="anim-float">
          <rect
            x="0"
            y="8"
            width="88"
            height="62"
            rx="14"
            fill="var(--svg-card-bg)"
            stroke="var(--border-strong)"
            strokeWidth="1.5"
          />
          <line x1="44" y1="0" x2="44" y2="8" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
          <circle cx="44" cy="0" r="3.5" fill="var(--coral)" />
          <rect x="20" y="18" width="48" height="28" rx="9" fill="var(--svg-soft-bg)" />
          <g className="anim-blink">
            <circle cx="35" cy="31" r="3" fill="var(--ink)" />
            <circle cx="53" cy="31" r="3" fill="var(--ink)" />
          </g>
          <path d="M 37 39 Q 44 43 51 39" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
          <text
            x="44"
            y="60"
            textAnchor="middle"
            fontFamily="JetBrains Mono, monospace"
            fontSize="9"
            fontWeight="600"
            fill="var(--ink-secondary)"
          >
            AI Studio
          </text>
        </g>
      </g>

      {/* Píldora flotante inferior */}
      <g transform="translate(154, 266)">
        <g className="anim-float-slow">
          <rect
            x="0"
            y="0"
            width="148"
            height="34"
            rx="17"
            fill="var(--svg-card-bg)"
            stroke="var(--border-strong)"
            strokeWidth="1.4"
          />
          <circle cx="18" cy="17" r="4.5" fill="var(--emerald)" />
          <text
            x="30"
            y="21"
            fontFamily="Inter, sans-serif"
            fontSize="11.5"
            fontWeight="600"
            fill="var(--ink)"
          >
            UI Craft · React · IA
          </text>
        </g>
      </g>
    </svg>
  );
}

/** Retrato ilustrado limpio de Steven para la sección Sobre mí */
export function StevenPortraitSVG() {
  return (
    <svg
      viewBox="0 0 280 280"
      fill="none"
      className="h-auto w-full select-none"
      role="img"
      aria-label="Retrato ilustrado de Steven Ortiz con lentes y lápiz digital"
    >
      <rect width="280" height="280" rx="18" fill="var(--svg-soft-bg)" />
      <circle cx="222" cy="56" r="44" fill="var(--accent)" opacity="0.12" />
      <circle cx="54" cy="222" r="38" fill="var(--coral)" opacity="0.1" />

      {/* Cuerpo / Sudadera */}
      <path
        d="M 54 280 C 58 214, 96 196, 140 196 C 184 196, 222 214, 226 280 Z"
        fill="var(--accent)"
      />
      <rect x="118" y="234" width="44" height="24" rx="7" fill="var(--svg-card-bg)" />
      <text
        x="140"
        y="250"
        textAnchor="middle"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontSize="13"
        fontWeight="800"
        fill="var(--accent)"
      >
        UI
      </text>

      {/* Cuello */}
      <path d="M 124 172 L 124 202 Q 140 212 156 202 L 156 172 Z" fill="#f2cda5" />

      {/* Diadema / audífonos */}
      <path d="M 84 128 C 82 74, 198 74, 196 128" stroke="#1e293b" strokeWidth="8" strokeLinecap="round" />
      <path d="M 84 128 C 82 74, 198 74, 196 128" stroke="var(--coral)" strokeWidth="3.5" strokeLinecap="round" />
      <rect x="72" y="114" width="18" height="34" rx="9" fill="var(--coral)" />
      <rect x="190" y="114" width="18" height="34" rx="9" fill="var(--coral)" />

      {/* Cabeza */}
      <path
        d="M 90 122 C 90 86, 190 86, 190 122 C 190 162, 168 184, 140 184 C 112 184, 90 162, 90 122 Z"
        fill="#f7d7b5"
      />
      {/* Cabello */}
      <path
        d="M 86 118 C 86 76, 124 64, 154 68 C 184 72, 196 94, 194 120 C 184 102, 170 96, 156 100 C 146 88, 122 92, 108 106 C 100 98, 92 108, 86 118 Z"
        fill="#1e293b"
      />

      {/* Lentes modernos */}
      <rect x="102" y="120" width="32" height="22" rx="7" fill="rgba(255,255,255,0.28)" stroke="#0f172a" strokeWidth="2.8" />
      <rect x="146" y="120" width="32" height="22" rx="7" fill="rgba(255,255,255,0.28)" stroke="#0f172a" strokeWidth="2.8" />
      <line x1="134" y1="130" x2="146" y2="130" stroke="#0f172a" strokeWidth="2.8" />

      {/* Ojos parpadeando */}
      <g className="anim-blink">
        <circle cx="118" cy="131" r="4.2" fill="#0f172a" />
        <circle cx="162" cy="131" r="4.2" fill="#0f172a" />
      </g>

      {/* Sonrisa */}
      <path d="M 126 157 Q 140 168 154 156" stroke="#0f172a" strokeWidth="3.5" strokeLinecap="round" />

      {/* Mano saludando con stylus/crayón */}
      <g transform="translate(202, 154) rotate(14)">
        <g className="anim-wave">
          <rect x="10" y="0" width="12" height="62" rx="6" fill="var(--amber)" />
          <path d="M 10 56 L 16 70 L 22 56 Z" fill="#1e293b" />
          <circle cx="16" cy="40" r="12" fill="#f7d7b5" />
        </g>
      </g>
    </svg>
  );
}

/** Miniatura SVG limpia y moderna para cada proyecto */
export function ProjectArtSVG({ type }: { type: ProjectItem["artType"] }) {
  if (type === "lumina") {
    return (
      <svg viewBox="0 0 340 168" fill="none" className="h-full w-full" aria-hidden="true">
        <rect width="340" height="168" fill="var(--svg-soft-bg)" />
        <rect x="20" y="20" width="156" height="128" rx="12" fill="var(--svg-card-bg)" stroke="var(--border-strong)" strokeWidth="1.4" />
        <text x="34" y="44" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13.5" fontWeight="700" fill="var(--ink)">
          Lumina UI
        </text>
        <rect x="112" y="31" width="52" height="18" rx="9" fill="var(--accent-soft)" />
        <text x="138" y="43" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="600" fill="var(--accent)">
          24 comps
        </text>
        <rect x="34" y="60" width="126" height="7" rx="3.5" fill="var(--border)" />
        <rect x="34" y="60" width="96" height="7" rx="3.5" fill="var(--accent)" />
        <rect x="34" y="76" width="84" height="6" rx="3" fill="var(--ink-muted)" opacity="0.35" />
        <rect x="34" y="102" width="76" height="26" rx="13" fill="var(--ink)" />
        <text x="72" y="119" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="600" fill="var(--svg-card-bg)">
          Copy TSX
        </text>

        <rect x="188" y="20" width="132" height="58" rx="12" fill="var(--svg-card-bg)" stroke="var(--border-strong)" strokeWidth="1.4" />
        <text x="202" y="52" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="600" fill="var(--ink)">
          Strict TS
        </text>
        <rect x="270" y="38" width="38" height="20" rx="10" fill="var(--emerald)" />
        <circle cx="298" cy="48" r="7" fill="#ffffff" />

        <rect x="188" y="90" width="132" height="58" rx="12" fill="var(--svg-card-bg)" stroke="var(--border-strong)" strokeWidth="1.4" />
        <text x="202" y="110" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="600" fill="var(--ink-muted)">
          TOKENS · 0 DEPS
        </text>
        <circle cx="208" cy="128" r="6" fill="var(--accent)" />
        <circle cx="226" cy="128" r="6" fill="var(--coral)" />
        <circle cx="244" cy="128" r="6" fill="var(--emerald)" />
        <circle cx="262" cy="128" r="6" fill="var(--amber)" />
      </svg>
    );
  }

  if (type === "bosquejo") {
    return (
      <svg viewBox="0 0 340 168" fill="none" className="h-full w-full" aria-hidden="true">
        <rect width="340" height="168" fill="var(--svg-soft-bg)" />
        <rect x="20" y="22" width="116" height="124" rx="12" fill="var(--svg-card-bg)" stroke="var(--border-strong)" strokeWidth="1.4" />
        <path d="M 36 46 H 116 M 36 62 H 116 V 96 H 36 Z M 36 112 H 104 M 36 124 H 82" stroke="var(--ink-muted)" strokeWidth="2" strokeDasharray="4 4" strokeLinecap="round" />
        <path className="anim-dash" d="M 146 84 Q 170 64 192 84" stroke="var(--accent)" strokeWidth="2.5" strokeDasharray="5 4" strokeLinecap="round" />
        <path d="M 186 76 L 196 85 L 185 92" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="204" y="22" width="116" height="124" rx="12" fill="var(--svg-card-bg)" stroke="var(--border-strong)" strokeWidth="1.5" />
        <rect x="218" y="36" width="88" height="44" rx="8" fill="var(--accent-soft)" />
        <circle cx="238" cy="58" r="9" fill="var(--accent)" />
        <rect x="254" y="52" width="42" height="5" rx="2.5" fill="var(--ink)" opacity="0.8" />
        <rect x="254" y="62" width="32" height="4.5" rx="2" fill="var(--ink-muted)" opacity="0.5" />
        <rect x="218" y="92" width="88" height="16" rx="6" fill="var(--emerald-soft)" />
        <rect x="218" y="116" width="58" height="18" rx="9" fill="var(--accent)" />
      </svg>
    );
  }

  if (type === "paleta") {
    return (
      <svg viewBox="0 0 340 168" fill="none" className="h-full w-full" aria-hidden="true">
        <rect width="340" height="168" fill="var(--svg-soft-bg)" />
        <g transform="translate(30, 26) rotate(-7)">
          <rect width="66" height="114" rx="11" fill="var(--accent)" />
          <rect x="0" y="80" width="66" height="34" rx="8" fill="var(--svg-card-bg)" />
          <text x="33" y="101" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="600" fill="var(--ink)">
            Cobalt
          </text>
        </g>
        <g transform="translate(96, 20) rotate(-1)">
          <rect width="66" height="116" rx="11" fill="var(--coral)" />
          <rect x="0" y="82" width="66" height="34" rx="8" fill="var(--svg-card-bg)" />
          <text x="33" y="103" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="600" fill="var(--ink)">
            Coral
          </text>
        </g>
        <g transform="translate(162, 26) rotate(6)">
          <rect width="66" height="114" rx="11" fill="var(--emerald)" />
          <rect x="0" y="80" width="66" height="34" rx="8" fill="var(--svg-card-bg)" />
          <text x="33" y="101" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="600" fill="var(--ink)">
            Menta
          </text>
        </g>
        <rect x="228" y="82" width="92" height="66" rx="12" fill="var(--svg-card-bg)" stroke="var(--border-strong)" strokeWidth="1.5" />
        <text x="274" y="117" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="26" fontWeight="800" fill="var(--ink)">
          Aa
        </text>
        <text x="274" y="136" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="600" fill="var(--emerald)">
          WCAG AAA ✓
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 340 168" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="340" height="168" fill="var(--svg-soft-bg)" />
      <path d="M 170 84 Q 112 48 76 52" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 170 84 Q 112 118 76 122" stroke="var(--coral)" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 170 84 Q 228 48 264 52" stroke="var(--emerald)" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 170 84 Q 228 118 264 122" stroke="var(--amber)" strokeWidth="2.4" strokeLinecap="round" />

      <rect x="122" y="60" width="96" height="48" rx="24" fill="var(--accent)" />
      <text x="170" y="89" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="14" fontWeight="700" fill="#ffffff">
        Idea IA
      </text>

      {[
        { x: 20, y: 34, label: "Resumen" },
        { x: 20, y: 104, label: "Flashcards" },
        { x: 230, y: 34, label: "Conexiones" },
        { x: 230, y: 104, label: "Quiz rápido" },
      ].map((node) => (
        <g key={node.label}>
          <rect
            x={node.x}
            y={node.y}
            width="90"
            height="32"
            rx="12"
            fill="var(--svg-card-bg)"
            stroke="var(--border-strong)"
            strokeWidth="1.4"
          />
          <text
            x={node.x + 45}
            y={node.y + 20}
            textAnchor="middle"
            fontFamily="Inter, sans-serif"
            fontSize="11.5"
            fontWeight="600"
            fill="var(--ink)"
          >
            {node.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** Diagrama del proceso en 3 pasos para el modal del proyecto */
export function ProjectProcessSVG({ title }: { title: string }) {
  return (
    <svg viewBox="0 0 600 186" fill="none" className="h-auto w-full" aria-label={`Proceso de diseño de ${title}`}>
      {/* Paso 1 */}
      <text x="95" y="16" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="600" fill="var(--ink-muted)">
        01 · Wireframe
      </text>
      <rect x="18" y="26" width="154" height="146" rx="12" fill="var(--svg-card-bg)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <path d="M 34 48 H 154 M 34 66 H 154 V 110 H 34 Z M 34 128 H 124 M 34 144 H 96" stroke="var(--ink-muted)" strokeWidth="1.8" strokeDasharray="4 4" strokeLinecap="round" />

      <path d="M 182 99 H 210 M 204 93 L 212 99 L 204 105" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Paso 2 */}
      <text x="301" y="16" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="600" fill="var(--accent)">
        02 · Sistema UI
      </text>
      <rect x="224" y="26" width="154" height="146" rx="12" fill="var(--svg-soft-bg)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <rect x="240" y="42" width="122" height="28" rx="8" fill="var(--svg-card-bg)" />
      <circle cx="258" cy="56" r="6" fill="var(--accent)" />
      <circle cx="276" cy="56" r="6" fill="var(--coral)" />
      <circle cx="294" cy="56" r="6" fill="var(--emerald)" />
      <circle cx="312" cy="56" r="6" fill="var(--amber)" />
      <rect x="240" y="80" width="56" height="44" rx="8" fill="var(--svg-card-bg)" />
      <rect x="306" y="80" width="56" height="44" rx="8" fill="var(--svg-card-bg)" />
      <rect x="240" y="136" width="122" height="18" rx="9" fill="var(--accent)" opacity="0.22" />

      <path d="M 388 99 H 416 M 410 93 L 418 99 L 410 105" stroke="var(--emerald)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Paso 3 */}
      <text x="507" y="16" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="600" fill="var(--emerald)">
        03 · Producto vivo
      </text>
      <rect x="430" y="26" width="154" height="146" rx="12" fill="var(--svg-card-bg)" stroke="var(--accent)" strokeWidth="1.6" />
      <rect x="444" y="42" width="126" height="66" rx="9" fill="var(--accent-soft)" />
      <text x="507" y="80" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="16" fontWeight="800" fill="var(--ink)">
        {title}
      </text>
      <rect x="446" y="120" width="84" height="22" rx="11" fill="var(--accent)" />
      <text x="507" y="160" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="500" fill="var(--ink-secondary)">
        Responsive · A11y · 165Hz
      </text>
    </svg>
  );
}
