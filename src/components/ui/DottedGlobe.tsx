import { useEffect, useMemo, useRef } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface DotPoint {
  x: number;
  y: number;
  z: number;
  isAccent: boolean;
}

/**
 * Lightweight 3D-projected dotted cosmic globe rendered on 2D canvas
 * (avoids allocating extra WebGL contexts) featuring a glowing Chandigarh beacon & orbital arc.
 */
export function DottedGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();
  const dragRef = useRef({ active: false, lastX: 0, velY: 0.0045 });

  const dots = useMemo<DotPoint[]>(() => {
    const count = 340;
    const golden = Math.PI * (3 - Math.sqrt(5));
    return Array.from({ length: count }, (_, i) => {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      return {
        x: Math.cos(theta) * r,
        y,
        z: Math.sin(theta) * r,
        isAccent: i % 11 === 0,
      };
    });
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let rotY = 0.7;
    const rotX = 0.28;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const size = Math.min(parent.clientWidth, 340);
      canvas.width = Math.floor(size * dpr);
      canvas.height = Math.floor(size * dpr);
      canvas.style.width = `${size}px`;
      canvas.style.height = `${size}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const width = parseFloat(canvas.style.width || '320');
      const height = parseFloat(canvas.style.height || '320');
      const cx = width / 2;
      const cy = height / 2;
      const radius = width * 0.36;

      ctx.clearRect(0, 0, width, height);

      // Soft outer halo
      const halo = ctx.createRadialGradient(cx, cy, radius * 0.3, cx, cy, radius * 1.28);
      halo.addColorStop(0, 'rgba(99, 102, 241, 0.14)');
      halo.addColorStop(0.65, 'rgba(56, 189, 248, 0.06)');
      halo.addColorStop(1, 'rgba(5, 8, 22, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.28, 0, Math.PI * 2);
      ctx.fill();

      // Subtle wireframe equator / orbital ellipse
      ctx.strokeStyle = 'rgba(129, 140, 248, 0.22)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(cx, cy, radius * 1.18, radius * 0.34, -0.22, 0, Math.PI * 2);
      ctx.stroke();

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      // Project sphere dots
      for (const dot of dots) {
        const x1 = dot.x * cosY - dot.z * sinY;
        const z1 = dot.z * cosY + dot.x * sinY;
        const y2 = dot.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + dot.y * sinX;

        const depth = (z2 + 1) / 2;
        if (depth < 0.14) continue;

        const px = cx + x1 * radius;
        const py = cy + y2 * radius;
        const size = dot.isAccent ? 1.85 : 1.15;
        const alpha = (0.14 + depth * 0.72).toFixed(3);

        ctx.beginPath();
        ctx.arc(px, py, size * (0.7 + depth * 0.45), 0, Math.PI * 2);
        ctx.fillStyle = dot.isAccent
          ? `rgba(56, 189, 248, ${alpha})`
          : `rgba(165, 180, 252, ${alpha})`;
        ctx.fill();
      }

      // Highlighted India / Chandigarh beacon point on sphere
      const bx = 0.45;
      const by = -0.44;
      const bz = 0.77;
      const bx1 = bx * cosY - bz * sinY;
      const bz1 = bz * cosY + bx * sinY;
      const by2 = by * cosX - bz1 * sinX;
      const bz2 = bz1 * cosX + by * sinX;

      if (bz2 > -0.15) {
        const bpx = cx + bx1 * radius;
        const bpy = cy + by2 * radius;

        // Glowing beacon ring
        ctx.beginPath();
        ctx.arc(bpx, bpy, 7, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(bpx, bpy, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = '#38bdf8';
        ctx.fill();

        // Orbital trajectory arc from beacon
        ctx.beginPath();
        ctx.moveTo(bpx, bpy);
        ctx.quadraticCurveTo(cx - radius * 0.1, cy - radius * 0.78, cx - radius * 0.55, cy - radius * 0.15);
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.48)';
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }
    };

    const tick = () => {
      if (!document.hidden && !dragRef.current.active) {
        rotY += dragRef.current.velY;
      }
      draw();
      if (!reducedMotion) {
        rafId = requestAnimationFrame(tick);
      }
    };

    resize();
    draw();
    if (!reducedMotion) {
      rafId = requestAnimationFrame(tick);
    }

    window.addEventListener('resize', resize, { passive: true });
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(rafId);
    };
  }, [dots, reducedMotion]);

  return (
    <div
      onPointerDown={(e) => {
        dragRef.current.active = true;
        dragRef.current.lastX = e.clientX;
      }}
      onPointerMove={(e) => {
        if (!dragRef.current.active) return;
        const dx = e.clientX - dragRef.current.lastX;
        dragRef.current.lastX = e.clientX;
        dragRef.current.velY = Math.max(-0.04, Math.min(0.04, dx * 0.002));
      }}
      onPointerUp={() => {
        dragRef.current.active = false;
        dragRef.current.velY = 0.0045;
      }}
      onPointerLeave={() => {
        dragRef.current.active = false;
        dragRef.current.velY = 0.0045;
      }}
      className="relative flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#070b1e]/70 p-5 select-none"
    >
      <canvas ref={canvasRef} aria-label="Interactive dotted globe centered on India" className="cursor-grab active:cursor-grabbing" />
      <div className="mt-2 flex items-center gap-2 font-mono text-xs text-slate-300">
        <span className="h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
        <span>Chandigarh, India · Remote &amp; On-site</span>
      </div>
    </div>
  );
}
