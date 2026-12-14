import { Bot, BookOpenCheck, Workflow } from 'lucide-react';
import { AI_WORK_ITEMS } from '@/data/aiWork';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { Badge } from '@/components/ui/Badge';
import TiltedCard from '@/components/reactbits/TiltedCard';
import SpotlightCard from '@/components/reactbits/SpotlightCard';

const ITEM_ICONS = [Workflow, Bot, BookOpenCheck] as const;

export function AIWorkSection() {
  return (
    <SectionWrapper
      id="ai-work"
      eyebrow="AI & Automation"
      title="Workflow automation & AI exploration"
      subtitle="A transparent look at my production n8n automation workflows alongside internal AI learning projects covering RAG, MCP, and tool calling."
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3" data-gsap="reveal-block">
        {AI_WORK_ITEMS.map((item, idx) => {
          const Icon = ITEM_ICONS[idx % ITEM_ICONS.length];
          const isProfessional = item.classification === 'Professional Work';

          return (
            <TiltedCard
              key={item.id}
              rotateAmplitude={7}
              scaleOnHover={1.02}
              glare={0.28}
              glareColor="#818cf8"
              shadow={0.4}
              radius="1rem"
              containerHeight="100%"
              containerWidth="100%"
              imageHeight="auto"
              imageWidth="100%"
              intro={false}
              showTooltip={false}
              className="h-full"
            >
              <SpotlightCard
                spotlightColor={isProfessional ? '#38bdf8' : '#a855f7'}
                intensity={0.2}
                proximity={220}
                borderGlow={0.8}
                className="cosmic-spotlight flex h-full flex-col rounded-2xl p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-500/15 text-indigo-200">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <Badge variant={isProfessional ? 'core' : 'accent'}>
                    {item.classification}
                  </Badge>
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold text-white">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {item.summary}
                </p>

                <ul className="mt-4 flex-1 space-y-2 text-sm leading-relaxed text-slate-300/90">
                  {item.details.map((detail, detailIdx) => (
                    <li key={detailIdx} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                  {item.tools.map((tool) => (
                    <Badge key={tool} variant="default">
                      {tool}
                    </Badge>
                  ))}
                </div>
              </SpotlightCard>
            </TiltedCard>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
