import { useCallback, useEffect, useRef, useState } from "react";
import { Eraser, Undo2, X } from "lucide-react";
import {
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
} from "@/components/liquid-glass/glass-button-group";

interface Stroke {
  color: string;
  points: Array<{ x: number; y: number }>;
}

const COLORS = [
  { id: "blue", label: "Azul cobalto", hex: "#2563eb" },
  { id: "coral", label: "Coral", hex: "#e8533f" },
  { id: "emerald", label: "Esmeralda", hex: "#0d9468" },
  { id: "amber", label: "Ámbar", hex: "#d97706" },
];

interface DoodleOverlayProps {
  active: boolean;
  onClose: () => void;
}

/**
 * Modo Garabato montado bajo demanda:
 * Cero consumo en reposo; al abrirse permite dibujar libremente con un dock flotante Liquid Glass.
 */
export function DoodleOverlay({ active, onClose }: DoodleOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const strokesRef = useRef<Stroke[]>([]);
  const drawingRef = useRef(false);
  const [color, setColor] = useState(COLORS[0].hex);
  const [strokeCount, setStrokeCount] = useState(0);

  const redraw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 4;

    for (const s of strokesRef.current) {
      if (s.points.length < 2) continue;
      ctx.beginPath();
      ctx.strokeStyle = s.color;
      ctx.moveTo(s.points[0].x, s.points[0].y);
      for (let i = 1; i < s.points.length; i++) {
        ctx.lineTo(s.points[i].x, s.points[i].y);
      }
      ctx.stroke();
    }
  }, []);

  useEffect(() => {
    if (!active) return;
    const resize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      redraw();
    };
    resize();
    window.addEventListener("resize", resize);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("keydown", onKey);
    };
  }, [active, onClose, redraw]);

  if (!active) return null;

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    strokesRef.current.push({ color, points: [{ x: e.clientX, y: e.clientY }] });
    setStrokeCount(strokesRef.current.length);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const current = strokesRef.current[strokesRef.current.length - 1];
    if (!current) return;
    current.points.push({ x: e.clientX, y: e.clientY });
    redraw();
  };

  const handlePointerUp = () => {
    drawingRef.current = false;
  };

  const handleUndo = () => {
    strokesRef.current.pop();
    setStrokeCount(strokesRef.current.length);
    redraw();
  };

  const handleClear = () => {
    strokesRef.current = [];
    setStrokeCount(0);
    redraw();
  };

  return (
    <>
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="fixed inset-0 z-40 cursor-crosshair touch-none"
        aria-label="Lienzo interactivo para dibujar sobre el portafolio"
      />

      {/* Dock flotante de Liquid Glass puro */}
      <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2">
        <GlassButtonGroup aria-label="Herramientas de dibujo" size="md" material="clear" tint={0.45}>
          {COLORS.map((c) => (
            <GlassButtonGroupItem
              key={c.id}
              aria-label={`Color ${c.label}`}
              aria-pressed={color === c.hex}
              onClick={() => setColor(c.hex)}
              className="!px-2.5"
            >
              <span
                className="block size-4 rounded-full transition-transform"
                style={{
                  backgroundColor: c.hex,
                  transform: color === c.hex ? "scale(1.22)" : "scale(1)",
                  boxShadow: color === c.hex ? `0 0 0 2px var(--surface), 0 0 0 3.5px ${c.hex}` : "none",
                }}
              />
            </GlassButtonGroupItem>
          ))}
          <GlassButtonGroupSeparator />
          <GlassButtonGroupItem aria-label="Deshacer trazo" disabled={strokeCount === 0} onClick={handleUndo} className="!px-2.5">
            <Undo2 className="size-4" />
          </GlassButtonGroupItem>
          <GlassButtonGroupItem aria-label="Borrar todo" disabled={strokeCount === 0} onClick={handleClear} className="!px-2.5">
            <Eraser className="size-4" />
          </GlassButtonGroupItem>
          <GlassButtonGroupSeparator />
          <GlassButtonGroupItem aria-label="Salir del modo dibujo" onClick={onClose}>
            <X className="size-4" />
            <span>Listo</span>
          </GlassButtonGroupItem>
        </GlassButtonGroup>
      </div>
    </>
  );
}
