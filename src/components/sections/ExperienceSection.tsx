import { Briefcase, Calendar } from 'lucide-react';
import { EXPERIENCE } from '@/data/experience';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { Badge } from '@/components/ui/Badge';
import { DottedGlobe } from '@/components/ui/DottedGlobe';
import SpotlightCard from '@/components/reactbits/SpotlightCard';

export function ExperienceSection() {
  return (
    <SectionWrapper
      id="experience"
      eyebrow="Experience"
      title="Professional timeline"
      subtitle="2+ years of professional software development experience building client applications, in-house full-stack services, and workflow automations."
    >
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Left: Animated vertical timeline */}
        <div className="relative space-y-6 before:absolute before:top-4 before:bottom-4 before:left-[19px] before:hidden before:w-px before:bg-gradient-to-b before:from-sky-400/75 before:via-indigo-500/45 before:to-transparent md:pl-12 md:before:block lg:col-span-7">
          {EXPERIENCE.map((item, index) => {
            const isCurrent = index === 0;
            return (
              <div key={item.id} className="relative" data-gsap="reveal-block">
                {/* Pulsing current-role beacon vs hollow historical dot */}
                <div
                  aria-hidden="true"
                  className="absolute top-7 -left-12 hidden h-10 w-10 items-center justify-center rounded-full border border-indigo-400/40 bg-[#090e24] text-indigo-300 md:flex"
                >
                  {isCurrent ? (
                    <span className="animate-beacon-pulse h-3 w-3 rounded-full bg-sky-400 shadow-[0_0_12px_#38bdf8]" />
                  ) : (
                    <Briefcase className="h-4 w-4 text-violet-300" />
                  )}
                </div>

                <SpotlightCard
                  spotlightColor={isCurrent ? '#38bdf8' : '#8b5cf6'}
                  intensity={0.18}
                  proximity={240}
                  borderGlow={0.75}
                  className="cosmic-spotlight rounded-2xl p-6 sm:p-7"
                >
                  <div className="flex flex-col justify-between gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-center">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-xl font-semibold text-white">
                          {item.role}
                        </h3>
                        {isCurrent && (
                          <span className="rounded-full border border-sky-400/40 bg-sky-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-sky-200 uppercase">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-base font-medium text-indigo-300">
                        {item.company}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="accent">
                        <Calendar className="mr-1.5 h-3 w-3" aria-hidden="true" />
                        {item.period}
                      </Badge>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {item.summary}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-300/95">
                    {item.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                    {item.technologies.map((tech) => (
                      <Badge key={tech} variant="default">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </SpotlightCard>
              </div>
            );
          })}
        </div>

        {/* Right: Sticky interactive 3D dotted cosmic globe */}
        <div className="space-y-4 lg:sticky lg:top-24 lg:col-span-5" data-gsap="reveal-block">
          <DottedGlobe />

          <SpotlightCard
            spotlightColor="#6366f1"
            intensity={0.16}
            proximity={220}
            borderGlow={0.7}
            className="cosmic-spotlight rounded-2xl p-5"
          >
            <p className="font-mono text-[11px] uppercase tracking-wider text-indigo-300">
              Delivery Scope
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Collaborated across client web builds, in-house MERN APIs, Razorpay &amp; Bitcoin payment flows, Lighthouse SEO audits, and internal AI knowledge-sharing sessions.
            </p>
          </SpotlightCard>
        </div>
      </div>
    </SectionWrapper>
  );
}
