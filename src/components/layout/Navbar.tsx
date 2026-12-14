import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Sparkles, X } from 'lucide-react';
import { NAV_ITEMS } from '@/data/navigation';
import { PROFILE } from '@/data/profile';
import { cn } from '@/lib/cn';
import type { SectionId } from '@/types/portfolio';

interface NavbarProps {
  activeSection: SectionId;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 pt-3 sm:pt-4">
      <a
        href="#main-content"
        className="sr-only pointer-events-auto focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 sm:px-8"
      >
        {/* Brand glass pill */}
        <a
          href="#hero"
          className={cn(
            'pointer-events-auto group inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border px-3.5 py-2 text-sm font-semibold tracking-tight text-white transition-all duration-300',
            scrolled
              ? 'border-white/15 bg-[#080d22]/85 shadow-[0_10px_30px_rgba(2,6,23,0.65)] backdrop-blur-xl'
              : 'border-white/10 bg-[#080d22]/55 backdrop-blur-md'
          )}
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-indigo-400/40 bg-indigo-500/20 text-indigo-300 transition-colors group-hover:border-sky-300/70 group-hover:text-white">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="font-display text-sm sm:text-base">{PROFILE.name}</span>
        </a>

        {/* Floating glassmorphic pill navigation bar */}
        <ul
          className={cn(
            'pointer-events-auto hidden items-center gap-1 rounded-full border px-2 py-1.5 transition-all duration-300 lg:flex',
            scrolled
              ? 'border-white/15 bg-[#080d22]/85 shadow-[0_12px_36px_rgba(2,6,23,0.7)] backdrop-blur-xl'
              : 'border-white/10 bg-[#080d22]/55 backdrop-blur-md'
          )}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'relative inline-flex flex-col items-center whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'text-white'
                      : 'text-slate-300/85 hover:text-white'
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-indigo-400/35 bg-indigo-500/20"
                    />
                  )}
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                      className="absolute -bottom-0.5 h-1 w-1 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right CTA pill */}
        <div className="pointer-events-auto hidden shrink-0 items-center lg:flex">
          <a
            href="#contact"
            className="inline-flex items-center whitespace-nowrap rounded-full border border-indigo-400/40 bg-indigo-500/20 px-4 py-2 text-xs font-semibold text-indigo-100 backdrop-blur-md transition-all hover:border-sky-400/60 hover:bg-indigo-500/30 hover:text-white"
          >
            Get in Touch
          </a>
        </div>

        {/* Mobile / tablet menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#080d22]/85 text-slate-200 backdrop-blur-xl transition-colors hover:bg-white/10 lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile / tablet navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto mx-5 mt-2 overflow-hidden rounded-2xl border border-white/15 bg-[#070b1e]/95 shadow-2xl backdrop-blur-xl sm:mx-8 lg:hidden"
          >
            <ul className="flex flex-col gap-1 p-3">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        'flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors',
                        isActive
                          ? 'border border-indigo-400/30 bg-indigo-500/15 text-white'
                          : 'text-slate-300 hover:bg-white/5 hover:text-white'
                      )}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
