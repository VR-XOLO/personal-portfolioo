import { PROFILE } from '@/data/profile';
import { NAV_ITEMS } from '@/data/navigation';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#040712]/85 pt-10 pb-20 backdrop-blur-md lg:pb-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 pr-16 sm:px-8 sm:pr-20 lg:flex-row lg:items-center lg:pr-8">
        <div>
          <p className="font-display text-sm font-semibold text-white">{PROFILE.name}</p>
          <p className="mt-1 text-xs text-slate-400">
            {PROFILE.roleTitle} · {PROFILE.location}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="text-xs text-slate-400 transition-colors hover:text-indigo-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <p className="text-xs text-slate-500">
          © {currentYear} {PROFILE.name}. Built with React, TypeScript &amp; Three.js.
        </p>
      </div>
    </footer>
  );
}
