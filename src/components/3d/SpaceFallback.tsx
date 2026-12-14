/**
 * Lightweight CSS-based ringed planet composition used when WebGL is unavailable,
 * on constrained hardware, or while the 3D canvas is lazy-loading.
 */
export function SpaceFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center select-none"
    >
      {/* Ambient nebula glow */}
      <div className="absolute h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl sm:h-80 sm:w-80" />
      <div className="animate-orbit-slow absolute h-72 w-72 rounded-full border border-indigo-400/15 sm:h-88 sm:w-88">
        <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-sky-300 shadow-[0_0_10px_#38bdf8]" />
      </div>

      {/* Tilted ring */}
      <div className="relative flex items-center justify-center">
        <div
          className="h-44 w-44 rounded-full border border-indigo-300/20 bg-gradient-to-br from-indigo-500 via-indigo-900 to-[#060a1e] shadow-[inset_-18px_-16px_38px_rgba(5,8,22,0.85),0_0_55px_rgba(99,102,241,0.3)] sm:h-56 sm:w-56"
        />
        <div
          className="pointer-events-none absolute h-20 w-72 -rotate-12 rounded-full border-2 border-sky-300/35 shadow-[0_0_24px_rgba(56,189,248,0.22)] sm:h-24 sm:w-92"
        />
      </div>
    </div>
  );
}
