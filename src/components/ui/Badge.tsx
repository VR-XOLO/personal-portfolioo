import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'accent' | 'subtle' | 'core';
  className?: string;
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  const variants = {
    default: 'border-slate-700/70 bg-slate-900/70 text-slate-200',
    accent: 'border-indigo-400/35 bg-indigo-500/15 text-indigo-200',
    core: 'border-sky-400/40 bg-sky-500/12 text-sky-200 shadow-[0_0_12px_rgba(56,189,248,0.08)]',
    subtle: 'border-white/10 bg-white/[0.04] text-slate-300',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-xs font-medium leading-none',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
