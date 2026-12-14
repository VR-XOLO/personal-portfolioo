import { SKILL_CATEGORIES } from '@/data/skills';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { Badge } from '@/components/ui/Badge';
import { OrbitalCloud } from '@/components/ui/OrbitalCloud';
import SpotlightCard from '@/components/reactbits/SpotlightCard';
import { cn } from '@/lib/cn';

const ROW_ONE_SKILLS = [
  'React.js',
  'TypeScript',
  'JavaScript',
  'Next.js',
  'Tailwind CSS',
  'Redux Toolkit',
  'HTML5',
  'CSS3',
  'Ant Design',
  'Material UI',
];

const ROW_TWO_SKILLS = [
  'Node.js',
  'Express.js',
  'MongoDB',
  'REST APIs',
  'Socket.IO',
  'JWT Auth',
  'n8n',
  'RAG',
  'MCP',
  'Lighthouse',
  'Vercel',
];

export function SkillsSection() {
  return (
    <SectionWrapper
      id="skills"
      eyebrow="Tech Stack"
      title="Skills & orbital technology map"
      subtitle="Focused primarily on React.js, JavaScript, and TypeScript frontend engineering, complemented by MERN backend work and practical n8n/AI integrations."
    >
      {/* Dual Opposing Horizontal Skill Marquee */}
      <div
        data-gsap="reveal-block"
        className="marquee-pause-on-hover mask-fade-x mb-10 space-y-3 overflow-hidden py-1"
      >
        <div className="flex w-max gap-3">
          <div className="animate-marquee-left flex shrink-0 gap-3">
            {[...ROW_ONE_SKILLS, ...ROW_ONE_SKILLS].map((skill, idx) => (
              <span
                key={`r1-${skill}-${idx}`}
                className="inline-flex items-center gap-2 rounded-xl border border-sky-400/25 bg-[#0a1026]/85 px-4 py-2 font-mono text-xs font-medium text-sky-100 shadow-[0_4px_16px_rgba(5,8,22,0.45)] transition-colors hover:border-sky-300/60"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="flex w-max gap-3">
          <div className="animate-marquee-right flex shrink-0 gap-3">
            {[...ROW_TWO_SKILLS, ...ROW_TWO_SKILLS].map((skill, idx) => (
              <span
                key={`r2-${skill}-${idx}`}
                className="inline-flex items-center gap-2 rounded-xl border border-indigo-400/25 bg-[#0a1026]/85 px-4 py-2 font-mono text-xs font-medium text-indigo-100 shadow-[0_4px_16px_rgba(5,8,22,0.45)] transition-colors hover:border-indigo-300/60"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive 3D Orbital Cloud + Legend */}
      <div className="mb-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12" data-gsap="reveal-block">
        <div className="lg:col-span-5">
          <OrbitalCloud />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          {SKILL_CATEGORIES.slice(0, 4).map((category) => (
            <SpotlightCard
              key={category.id}
              spotlightColor={category.isPrimary ? '#38bdf8' : '#6366f1'}
              intensity={0.18}
              proximity={220}
              borderGlow={0.75}
              className={cn(
                'cosmic-spotlight rounded-2xl p-5',
                category.isPrimary && 'sm:col-span-2 border-sky-400/25'
              )}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="font-display text-base font-semibold text-white">
                    {category.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-400">{category.subtitle}</p>
                </div>
                {category.emphasisNote && (
                  <Badge variant="core">{category.emphasisNote}</Badge>
                )}
              </div>

              <ul className="mt-4 flex flex-wrap gap-1.5">
                {category.skills.map((skill) => (
                  <li key={skill.name}>
                    <Badge
                      variant={
                        skill.tier === 'core'
                          ? 'core'
                          : skill.tier === 'proficient'
                          ? 'accent'
                          : 'subtle'
                      }
                    >
                      {skill.name}
                    </Badge>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          ))}
        </div>
      </div>

      {/* Core Practices + Legend */}
      <div data-gsap="reveal-block">
        {SKILL_CATEGORIES.slice(4).map((category) => (
          <SpotlightCard
            key={category.id}
            spotlightColor="#8b5cf6"
            intensity={0.16}
            proximity={220}
            borderGlow={0.7}
            className="cosmic-spotlight rounded-2xl p-5 sm:p-6"
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-base font-semibold text-white">
                  {category.title}
                </h3>
                <p className="mt-0.5 text-xs text-slate-400">{category.subtitle}</p>
              </div>
              <ul className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <li key={skill.name}>
                    <Badge variant={skill.tier === 'core' ? 'core' : 'accent'}>
                      {skill.name}
                    </Badge>
                  </li>
                ))}
              </ul>
            </div>
          </SpotlightCard>
        ))}

        <div className="mt-5 flex flex-wrap items-center gap-5 text-xs text-slate-400">
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-sky-400" />
            Core Strength
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-indigo-400/80" />
            Production Experience
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-slate-500" />
            Hands-on / Exploration
          </span>
        </div>
      </div>
    </SectionWrapper>
  );
}
