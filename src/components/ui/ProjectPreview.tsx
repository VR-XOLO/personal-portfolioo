import type { ProjectItem } from '@/types/portfolio';
import {
  CreditCard,
  FileSearch,
  Gauge,
  LayoutGrid,
  MessageSquare,
  Workflow,
} from 'lucide-react';

interface ProjectPreviewProps {
  project: ProjectItem;
}

const VARIANT_META: Record<
  ProjectItem['previewVariant'],
  {
    gradient: string;
    accent: string;
    label: string;
    Icon: typeof CreditCard;
  }
> = {
  fintech: {
    gradient: 'from-indigo-500/20 via-violet-500/10 to-sky-500/15',
    accent: 'text-indigo-300 border-indigo-400/30 bg-indigo-500/15',
    label: 'Auth & Payment Flows',
    Icon: CreditCard,
  },
  realtime: {
    gradient: 'from-sky-500/20 via-indigo-500/10 to-emerald-500/10',
    accent: 'text-sky-300 border-sky-400/30 bg-sky-500/15',
    label: 'MERN + Socket.IO',
    Icon: MessageSquare,
  },
  performance: {
    gradient: 'from-cyan-500/20 via-blue-500/10 to-indigo-500/15',
    accent: 'text-cyan-300 border-cyan-400/30 bg-cyan-500/15',
    label: 'SEO & Lighthouse',
    Icon: Gauge,
  },
  editorial: {
    gradient: 'from-violet-500/20 via-fuchsia-500/10 to-indigo-500/15',
    accent: 'text-violet-300 border-violet-400/30 bg-violet-500/15',
    label: 'Frontend Architecture',
    Icon: LayoutGrid,
  },
  automation: {
    gradient: 'from-amber-500/15 via-indigo-500/10 to-sky-500/15',
    accent: 'text-amber-200 border-amber-400/30 bg-amber-500/10',
    label: 'n8n Pipeline',
    Icon: Workflow,
  },
  rag: {
    gradient: 'from-purple-500/20 via-indigo-500/15 to-cyan-500/15',
    accent: 'text-purple-200 border-purple-400/30 bg-purple-500/15',
    label: 'RAG Retrieval Flow',
    Icon: FileSearch,
  },
};

/**
 * Renders supplied screenshot when verified, or a neutral abstract cosmic preview
 * so client confidentiality is respected and no fake UI screenshots are fabricated.
 */
export function ProjectPreview({ project }: ProjectPreviewProps) {
  if (project.imagePath) {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10 bg-[#060a1b]">
        <img
          src={project.imagePath}
          alt={`${project.title} preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  const meta = VARIANT_META[project.previewVariant];
  const Icon = meta.Icon;

  return (
    <div
      className={`cosmic-grid-bg relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br ${meta.gradient} p-4`}
      aria-hidden="true"
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#060a1b]/75 px-2.5 py-1 font-mono text-[11px] text-slate-200">
          <Icon className="h-3.5 w-3.5 text-indigo-300" />
          {meta.label}
        </span>
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-indigo-400/50" />
        </div>
      </div>

      {/* Abstract geometric node/orbital motif */}
      <div className="relative my-auto flex items-center justify-center py-2">
        <div className="relative flex items-center gap-3">
          <div className="h-10 w-16 rounded-lg border border-white/15 bg-[#050816]/65 shadow-inner" />
          <div className="h-px w-6 bg-gradient-to-r from-indigo-400/60 to-sky-400/60" />
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-xl border ${meta.accent} shadow-[0_0_24px_rgba(99,102,241,0.2)]`}
          >
            <Icon className="h-5 w-5" />
          </div>
          <div className="h-px w-6 bg-gradient-to-r from-sky-400/60 to-violet-400/60" />
          <div className="h-10 w-16 rounded-lg border border-white/15 bg-[#050816]/65 shadow-inner" />
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-slate-400">
        <span>{project.category}</span>
        <span>Visual Placeholder</span>
      </div>
    </div>
  );
}
