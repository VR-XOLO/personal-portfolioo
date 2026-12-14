import { Suspense, lazy, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE } from '@/data/profile';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useWebGLSupport } from '@/hooks/useWebGLSupport';

const AstronautLoaderScene = lazy(
  () => import('@/components/3d/AstronautLoaderScene')
);

const TELEMETRY_PHASES = [
  'INITIALIZING EVA TELEMETRY',
  'SYNCHRONIZING ORBITAL VECTOR',
  'ENTERING DEEP-SPACE PORTFOLIO',
] as const;

const LOADER_DURATION_MS = 2200;

interface SpaceLoaderProps {
  onComplete?: () => void;
}

function AstronautFallback() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center"
    >
      <div className="relative flex h-40 w-40 items-center justify-center rounded-full border border-indigo-400/30 bg-indigo-500/10 shadow-[0_0_50px_rgba(99,102,241,0.28)]">
        <div className="h-24 w-24 rounded-full border border-amber-400/50 bg-gradient-to-br from-amber-500/70 via-amber-700/60 to-[#0e1538]" />
      </div>
    </div>
  );
}

/**
 * Cinematic cosmic preloader featuring an interactive 3D floating EVA Astronaut,
 * tabular telemetry progress, and instant skip / reduced-motion bypass.
 */
export function SpaceLoader({ onComplete }: SpaceLoaderProps) {
  const reducedMotion = useReducedMotion();
  const { supported: webglSupported } = useWebGLSupport();
  const [progress, setProgress] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  const visible = !reducedMotion && !dismissed;

  useEffect(() => {
    if (reducedMotion || dismissed) return;

    const start = performance.now();
    let rafId = 0;
    let finishTimer: ReturnType<typeof setTimeout> | undefined;

    const tick = (now: number) => {
      const elapsed = now - start;
      const linear = Math.min(1, elapsed / LOADER_DURATION_MS);
      const eased = 1 - Math.pow(1 - linear, 2.2);
      setProgress(Math.round(eased * 100));

      if (linear < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        finishTimer = setTimeout(() => {
          setDismissed(true);
          onComplete?.();
        }, 220);
      }
    };

    rafId = requestAnimationFrame(tick);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        cancelAnimationFrame(rafId);
        if (finishTimer) clearTimeout(finishTimer);
        setDismissed(true);
        onComplete?.();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      cancelAnimationFrame(rafId);
      if (finishTimer) clearTimeout(finishTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [reducedMotion, dismissed, onComplete]);

  const handleSkip = () => {
    setProgress(100);
    setDismissed(true);
    onComplete?.();
  };

  const phaseIndex = progress < 35 ? 0 : progress < 78 ? 1 : 2;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="space-loader"
          role="status"
          aria-live="polite"
          aria-label="Loading Mohammad Sahil portfolio"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.03,
            filter: 'blur(8px)',
            transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#050816] px-6 py-8 select-none"
        >
          {/* Ambient deep-space nebula glow behind the 3D astronaut */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[440px] w-[440px] rounded-full bg-indigo-600/20 blur-[120px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[260px] w-[260px] translate-x-16 -translate-y-16 rounded-full bg-sky-500/15 blur-[95px]"
          />

          {/* 3D Floating EVA Astronaut Stage */}
          <div className="relative h-[300px] w-full max-w-[340px] sm:h-[360px] sm:max-w-[400px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 rounded-full border border-indigo-400/15"
            />
            {webglSupported ? (
              <Suspense fallback={<AstronautFallback />}>
                <AstronautLoaderScene reducedMotion={reducedMotion} />
              </Suspense>
            ) : (
              <AstronautFallback />
            )}
          </div>

          {/* Identity + Telemetry Readout */}
          <div className="relative z-10 mt-2 flex w-full max-w-xs flex-col items-center text-center">
            <p className="font-display text-lg font-semibold tracking-tight text-white">
              {PROFILE.name}
            </p>
            <p className="mt-1 font-mono text-[11px] tracking-[0.18em] text-sky-300/90 uppercase">
              {TELEMETRY_PHASES[phaseIndex]}
            </p>

            <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-white/10">
              <div
                style={{ width: `${progress}%` }}
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-sky-400 to-amber-300 shadow-[0_0_12px_rgba(56,189,248,0.8)] transition-[width] duration-75 ease-out"
              />
            </div>

            <div className="mt-2.5 flex w-full items-center justify-between font-mono text-[11px] text-slate-400">
              <span>EVA SUIT SYNC</span>
              <span className="tabular-nums text-indigo-200">
                {String(progress).padStart(3, '0')}%
              </span>
            </div>

            <button
              type="button"
              onClick={handleSkip}
              className="mt-5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 font-mono text-[11px] tracking-wider text-slate-300 uppercase transition-colors hover:border-indigo-400/50 hover:bg-indigo-500/15 hover:text-white"
            >
              Skip Intro
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
