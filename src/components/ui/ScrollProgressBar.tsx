import { motion, useScroll, useSpring } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Slim luminous cosmic scroll-depth rail fixed to the top viewport edge.
 */
export function ScrollProgressBar() {
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (reducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-gradient-to-r from-indigo-500 via-sky-400 to-violet-400 shadow-[0_0_12px_rgba(56,189,248,0.65)]"
    />
  );
}
