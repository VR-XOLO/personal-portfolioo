import { GraduationCap, Layers, MapPin, Server, Sparkles } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { Badge } from '@/components/ui/Badge';
import SpotlightCard from '@/components/reactbits/SpotlightCard';
import ShinyText from '@/components/reactbits/ShinyText';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const MARQUEE_LEFT = [
  'React.js',
  'TypeScript',
  'JavaScript',
  'Next.js',
  'Tailwind CSS',
  'Redux Toolkit',
  'HTML5 & CSS3',
  'Ant Design',
];

const MARQUEE_RIGHT = [
  'Node.js',
  'Express.js',
  'MongoDB',
  'REST APIs',
  'Socket.IO',
  'n8n Workflows',
  'RAG',
  'Razorpay',
];

export function AboutSection() {
  const reducedMotion = useReducedMotion();

  return (
    <SectionWrapper
      id="about"
      eyebrow="About"
      title="Frontend craft backed by full-stack delivery"
      subtitle={PROFILE.positioning}
    >
      {/* Cosmic Magic Bento Grid powered by React Bits SpotlightCard proximity glow */}
      <div
        data-gsap="reveal-block"
        className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4"
      >
        {/* 2x2 Primary Focus & Narrative Card */}
        <SpotlightCard
          spotlightColor="#6366f1"
          intensity={0.2}
          proximity={240}
          borderGlow={0.8}
          flare
          className="cosmic-spotlight rounded-2xl p-6 sm:p-8 md:col-span-2 lg:row-span-2"
        >
          <div className="flex h-full flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/35 bg-indigo-500/15 text-indigo-200">
                  <Layers className="h-5 w-5" aria-hidden="true" />
                </span>
                <Badge variant="core">Strongest Area: Frontend</Badge>
              </div>

              <h3 className="mt-5 font-display text-2xl font-semibold text-white">
                Responsive React interfaces, clean architecture &amp; reliable integrations
              </h3>

              <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-5 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1">
                <Server className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                MERN In-House APIs
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1">
                <Sparkles className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
                n8n &amp; RAG Workflows
              </span>
            </div>
          </div>
        </SpotlightCard>

        {/* 1x1 Current Role Beacon Card */}
        <SpotlightCard
          spotlightColor="#38bdf8"
          intensity={0.22}
          proximity={240}
          borderGlow={0.8}
          className="cosmic-spotlight rounded-2xl p-6"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-wider text-sky-300">
              Current Role
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
              <span className="animate-status-pulse h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Active
            </span>
          </div>
          <h3 className="mt-4 font-display text-lg font-semibold text-white">
            Associate Web Developer
          </h3>
          <p className="mt-1 text-sm font-medium text-indigo-300">Webspero Solutions</p>
          <p className="mt-3 font-mono text-xs text-slate-400">June 2024 – Present</p>
        </SpotlightCard>

        {/* 1x1 Education & Base Card */}
        <SpotlightCard
          spotlightColor="#8b5cf6"
          intensity={0.22}
          proximity={240}
          borderGlow={0.8}
          className="cosmic-spotlight rounded-2xl p-6"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-wider text-violet-300">
              Foundation
            </span>
            <GraduationCap className="h-4 w-4 text-violet-300" aria-hidden="true" />
          </div>
          <h3 className="mt-4 font-display text-lg font-semibold text-white">
            {PROFILE.education.degree}
          </h3>
          <p className="mt-1 text-sm text-slate-300">
            {PROFILE.education.institution} ({PROFILE.education.period}) ·{' '}
            <span className="font-semibold text-white">{PROFILE.education.score}</span>
          </p>
          <p className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
            <MapPin className="h-3.5 w-3.5 text-indigo-300" aria-hidden="true" />
            {PROFILE.location}
          </p>
        </SpotlightCard>

        {/* 2x1 Opposing Dual-Column Vertical Tech Marquee */}
        <SpotlightCard
          spotlightColor="#38bdf8"
          intensity={0.18}
          proximity={240}
          borderGlow={0.8}
          className="cosmic-spotlight rounded-2xl p-5 md:col-span-2"
        >
          <div className="flex h-full flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="max-w-[200px]">
              <p className="font-mono text-[11px] uppercase tracking-wider text-sky-300">
                Daily Stack
              </p>
              <h3 className="mt-1.5 font-display text-lg font-semibold text-white">
                Frontend first, full-stack ready
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                2+ years shipping React UIs, APIs, payment flows, and workflow automations.
              </p>
            </div>

            <div className="marquee-pause-on-hover mask-fade-y grid h-[176px] flex-1 grid-cols-2 gap-3 overflow-hidden">
              {/* Column 1 scrolling upward */}
              <div className="overflow-hidden">
                <div className="animate-marquee-up flex flex-col gap-2">
                  {[...MARQUEE_LEFT, ...MARQUEE_LEFT].map((item, idx) => (
                    <span
                      key={`${item}-${idx}`}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-center font-mono text-xs text-slate-200 transition-colors hover:border-sky-400/50 hover:text-sky-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Column 2 scrolling downward */}
              <div className="overflow-hidden">
                <div className="animate-marquee-down flex flex-col gap-2">
                  {[...MARQUEE_RIGHT, ...MARQUEE_RIGHT].map((item, idx) => (
                    <span
                      key={`${item}-${idx}`}
                      className="rounded-lg border border-indigo-400/20 bg-indigo-500/10 px-3 py-2 text-center font-mono text-xs text-indigo-100 transition-colors hover:border-indigo-300/60 hover:text-white"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </SpotlightCard>

        {/* 4x1 Statement Banner */}
        <SpotlightCard
          spotlightColor="#a855f7"
          intensity={0.22}
          proximity={280}
          borderGlow={0.85}
          className="cosmic-spotlight relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-950/80 via-[#0d1330]/90 to-sky-950/70 p-6 sm:p-7 md:col-span-2 lg:col-span-4"
        >
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="max-w-3xl">
              <p className="font-mono text-xs uppercase tracking-widest text-indigo-300">
                Engineering Focus
              </p>
              <p className="mt-2 font-display text-lg font-medium text-white sm:text-xl">
                <ShinyText
                  text="Fast, accessible interfaces built with React & TypeScript — connected cleanly to real-world APIs, payment flows, and practical AI automations."
                  color="#e2e8f0"
                  shineColor="#ffffff"
                  speed={4}
                  disabled={reducedMotion}
                />
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <Badge variant="core">2+ Years Exp</Badge>
              <Badge variant="accent">Lighthouse &amp; SEO</Badge>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </SectionWrapper>
  );
}
