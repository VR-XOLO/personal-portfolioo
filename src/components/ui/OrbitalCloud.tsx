import { useEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface CloudNode {
  label: string;
  tier: 'core' | 'proficient' | 'hands-on';
  x: number;
  y: number;
  z: number;
}

const CLOUD_SKILLS: { label: string; tier: CloudNode['tier'] }[] = [
  { label: 'React.js', tier: 'core' },
  { label: 'TypeScript', tier: 'core' },
  { label: 'JavaScript', tier: 'core' },
  { label: 'Tailwind CSS', tier: 'core' },
  { label: 'HTML5', tier: 'core' },
  { label: 'CSS3', tier: 'core' },
  { label: 'Next.js', tier: 'proficient' },
  { label: 'Redux Toolkit', tier: 'proficient' },
  { label: 'Node.js', tier: 'proficient' },
  { label: 'Express.js', tier: 'proficient' },
  { label: 'MongoDB', tier: 'proficient' },
  { label: 'REST APIs', tier: 'core' },
  { label: 'n8n', tier: 'proficient' },
  { label: 'RAG', tier: 'hands-on' },
  { label: 'MCP', tier: 'hands-on' },
  { label: 'Socket.IO', tier: 'hands-on' },
  { label: 'Ant Design', tier: 'proficient' },
  { label: 'Lighthouse', tier: 'proficient' },
  { label: 'Git', tier: 'core' },
  { label: 'Vercel', tier: 'proficient' },
];

/**
 * 3D Fibonacci-sphere orbiting skill cloud layered over concentric SVG orbital rings.
 * Cursor movement steers spherical rotation; respects reduced motion and tab visibility.
 */
export function OrbitalCloud() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [angles, setAngles] = useState({ rx: 0.25, ry: 0.4 });
  const targetVelRef = useRef({ vx: 0.0022, vy: 0.0055 });

  const basePoints = useMemo<CloudNode[]>(() => {
    const n = CLOUD_SKILLS.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    return CLOUD_SKILLS.map((skill, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      return {
        ...skill,
        x: Math.cos(theta) * radiusAtY,
        y,
        z: Math.sin(theta) * radiusAtY,
      };
    });
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    let rafId = 0;

    const tick = () => {
      if (!document.hidden) {
        setAngles((prev) => ({
          rx: prev.rx + targetVelRef.current.vx,
          ry: prev.ry + targetVelRef.current.vy,
        }));
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    targetVelRef.current = {
      vx: -ny * 0.012,
      vy: nx * 0.016,
    };
  };

  const handlePointerLeave = () => {
    targetVelRef.current = { vx: 0.0022, vy: 0.0055 };
  };

  const cosX = Math.cos(angles.rx);
  const sinX = Math.sin(angles.rx);
  const cosY = Math.cos(angles.ry);
  const sinY = Math.sin(angles.ry);
  const radiusPx = 128;

  const projected = basePoints.map((p) => {
    // Rotate around Y
    const x1 = p.x * cosY - p.z * sinY;
    const z1 = p.z * cosY + p.x * sinY;
    // Rotate around X
    const y2 = p.y * cosX - z1 * sinX;
    const z2 = z1 * cosX + p.y * sinX;

    const depth = (z2 + 1) / 2; // 0 (back) -> 1 (front)
    const scale = 0.68 + depth * 0.44;
    const opacity = 0.24 + depth * 0.76;

    return {
      ...p,
      px: x1 * radiusPx,
      py: y2 * radiusPx,
      depth,
      scale,
      opacity,
      zIndex: Math.round(depth * 100),
    };
  });

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label="Interactive 3D orbital skill sphere"
      className="relative flex h-[320px] w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#070b1e]/75 select-none sm:h-[360px]"
    >
      {/* Concentric SVG orbital rings */}
      <svg
        viewBox="0 0 100 100"
        aria-hidden="true"
        className="pointer-events-none absolute h-[92%] w-[92%] opacity-45"
      >
        {[12, 19, 26, 33, 40, 47].map((r, idx) => (
          <circle
            key={r}
            cx="50"
            cy="50"
            r={r}
            fill="none"
            stroke={idx % 2 === 0 ? 'rgba(129, 140, 248, 0.26)' : 'rgba(56, 189, 248, 0.2)'}
            strokeWidth="0.35"
            strokeDasharray={idx % 3 === 0 ? '1.8 1.6' : undefined}
          />
        ))}
      </svg>

      {/* Center nebula core */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-28 w-28 rounded-full bg-indigo-500/20 blur-2xl"
      />

      {/* Projected 3D skill nodes */}
      <div className="relative h-0 w-0">
        {projected.map((node) => {
          const tierClass =
            node.tier === 'core'
              ? 'border-sky-400/50 bg-sky-500/20 text-sky-100 shadow-[0_0_14px_rgba(56,189,248,0.2)]'
              : node.tier === 'proficient'
              ? 'border-indigo-400/40 bg-indigo-500/20 text-indigo-100'
              : 'border-violet-400/35 bg-violet-500/15 text-violet-100';

          return (
            <span
              key={node.label}
              style={{
                transform: `translate3d(${node.px.toFixed(1)}px, ${node.py.toFixed(1)}px, 0) translate(-50%, -50%) scale(${node.scale.toFixed(3)})`,
                opacity: Number(node.opacity.toFixed(3)),
                zIndex: node.zIndex,
              }}
              className={`absolute top-0 left-0 whitespace-nowrap rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium backdrop-blur-sm ${tierClass}`}
            >
              {node.label}
            </span>
          );
        })}
      </div>

      <span className="pointer-events-none absolute bottom-3 font-mono text-[10px] tracking-widest text-slate-400 uppercase">
        Move cursor to steer orbital cloud
      </span>
    </div>
  );
}
