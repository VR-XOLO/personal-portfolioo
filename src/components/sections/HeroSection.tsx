import { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, MapPin, Move3d, Sparkles } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useWebGLSupport } from '@/hooks/useWebGLSupport';
import { SpaceFallback } from '@/components/3d/SpaceFallback';
import { BlurText } from '@/components/ui/BlurText';
import TextType from '@/components/reactbits/TextType';
import ShinyText from '@/components/reactbits/ShinyText';
import Magnet from '@/components/reactbits/Magnet';
import StarBorder from '@/components/reactbits/StarBorder';

const SpaceScene = lazy(() => import('@/components/3d/SpaceScene'));

const TYPED_ROLES = [
  'MERN Stack Developer',
  'React.js & TypeScript Specialist',
  'Next.js & Frontend Engineer',
  'n8n & AI Workflow Builder',
];

export function HeroSection() {
  const reducedMotion = useReducedMotion();
  const { supported, isConstrained } = useWebGLSupport();

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100vh-1rem)] items-center pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        {/* Left: Accessible HTML copy & React Bits interactions */}
        <div className="relative z-10 lg:col-span-7">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-5 flex flex-wrap items-center gap-2"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-medium text-indigo-200 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-sky-400" aria-hidden="true" />
              <ShinyText
                text={PROFILE.roleTitle}
                color="#c7d2fe"
                shineColor="#ffffff"
                speed={3.2}
                disabled={reducedMotion}
                className="text-xs font-medium"
              />
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-slate-300 backdrop-blur-sm">
              <MapPin className="h-3 w-3 shrink-0 text-indigo-300" aria-hidden="true" />
              {PROFILE.location}
            </span>
          </motion.div>

          {/* Monospace React Bits TextType cycling roles */}
          <div className="mb-3 flex min-h-[1.75rem] items-center gap-2 font-mono text-sm font-medium text-sky-300 sm:text-base">
            <span className="text-indigo-400" aria-hidden="true">&gt;</span>
            {reducedMotion ? (
              <span>{PROFILE.name} — {TYPED_ROLES[0]}</span>
            ) : (
              <TextType
                text={TYPED_ROLES}
                typingSpeed={55}
                deletingSpeed={32}
                pauseDuration={2000}
                cursorStyle="bar"
                cursorColor="#38bdf8"
                textColors={['#38bdf8', '#818cf8', '#a5b4fc', '#67e8f9']}
              />
            )}
          </div>

          <h1
            id="hero-heading"
            className="font-display text-3xl leading-[1.12] font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem]"
          >
            <BlurText text={PROFILE.heroHeadline} delay={0.08} />
          </h1>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-300/95 sm:text-lg"
          >
            {PROFILE.heroSubheadline}
          </motion.p>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Magnet padding={60} magnetStrength={3.5} disabled={reducedMotion}>
              <StarBorder
                as="a"
                href="#projects"
                color="#38bdf8"
                trailColor="#818cf8"
                backgroundColor="#4f46e5"
                textColor="#ffffff"
                borderColor="rgba(129, 140, 248, 0.45)"
                radius={9999}
                duration={3.5}
                stars={2}
                sparkle={!reducedMotion}
                className="group px-6 py-3 text-sm font-semibold shadow-[0_0_28px_rgba(99,102,241,0.4)] transition-transform hover:scale-[1.02]"
              >
                <span>Explore Projects</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </StarBorder>
            </Magnet>

            <Magnet padding={55} magnetStrength={3.5} disabled={reducedMotion}>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur-sm transition-colors hover:border-indigo-400/45 hover:bg-indigo-500/12"
              >
                <Mail className="h-4 w-4 text-indigo-300" aria-hidden="true" />
                Contact Me
              </a>
            </Magnet>
          </motion.div>

          {/* Concise factual proof bar */}
          <motion.dl
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.42 }}
            className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6"
          >
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Experience
              </dt>
              <dd className="mt-1 font-display text-lg font-semibold text-white">2+ Years</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Core Focus
              </dt>
              <dd className="mt-1 font-display text-lg font-semibold text-white">
                React &amp; MERN
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Automation
              </dt>
              <dd className="mt-1 font-display text-lg font-semibold text-white">
                n8n &amp; RAG
              </dd>
            </div>
          </motion.dl>
        </div>

        {/* Right: Draggable 3D Ringed Planet + Lightweight Fallback */}
        <div className="relative flex flex-col items-center lg:col-span-5">
          <div className="relative h-[320px] w-full sm:h-[390px] lg:h-[460px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 rounded-full bg-indigo-500/14 blur-3xl"
            />
            {supported ? (
              <Suspense fallback={<SpaceFallback />}>
                <SpaceScene reducedMotion={reducedMotion} isConstrained={isConstrained} />
              </Suspense>
            ) : (
              <SpaceFallback />
            )}
          </div>
          {supported && !reducedMotion && (
            <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-slate-400 uppercase">
              <Move3d className="h-3.5 w-3.5 text-indigo-300" aria-hidden="true" />
              Drag planet to orbit
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
