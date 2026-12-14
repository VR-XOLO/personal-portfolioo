import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import type { SectionId } from '@/types/portfolio';

interface SectionWrapperProps {
  id: SectionId;
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}

/**
 * Consistent semantic section container with accessible heading hierarchy
 * and dedicated GSAP reveal target attributes.
 */
export function SectionWrapper({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  className,
}: SectionWrapperProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn('relative py-20 sm:py-24 lg:py-28', className)}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 max-w-2xl" data-gsap="section-header">
          <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-indigo-300/90">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400 shadow-[0_0_10px_#38bdf8]" />
            {eyebrow}
          </p>
          <h2
            id={headingId}
            className="text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            {title}
          </h2>
          {subtitle && (
            <p className="mt-3.5 text-base leading-relaxed text-slate-300/90 sm:text-lg">
              {subtitle}
            </p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
