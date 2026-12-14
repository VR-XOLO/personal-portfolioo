import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface Star {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  speed: number;
  phase: number;
}

/**
 * Lightweight, non-intrusive deep-space starfield canvas.
 * Automatically pauses when the document tab is hidden or reduced motion is requested.
 */
export function StarfieldBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let stars: Star[] = [];

    const buildStars = () => {
      const area = width * height;
      const count = Math.min(95, Math.max(40, Math.floor(area / 22000)));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.25 + 0.35,
        alpha: Math.random() * 0.5 + 0.25,
        speed: Math.random() * 0.008 + 0.004,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildStars();
    };

    const renderStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const star of stars) {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(219, 234, 254, ${star.alpha})`;
        ctx.fill();
      }
    };

    let tick = 0;
    const renderFrame = () => {
      if (document.hidden) {
        animationFrameId = requestAnimationFrame(renderFrame);
        return;
      }

      tick += 1;
      ctx.clearRect(0, 0, width, height);

      for (const star of stars) {
        const twinkle = 0.65 + 0.35 * Math.sin(tick * star.speed + star.phase);
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(219, 234, 254, ${(star.alpha * twinkle).toFixed(3)})`;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(renderFrame);
    };

    resize();
    if (reducedMotion) {
      renderStatic();
    } else {
      animationFrameId = requestAnimationFrame(renderFrame);
    }

    const onResize = () => {
      resize();
      if (reducedMotion) renderStatic();
    };

    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-75"
    />
  );
}
