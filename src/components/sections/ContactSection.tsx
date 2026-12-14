import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FileText,
  Mail,
  Send,
  ShieldAlert,
} from 'lucide-react';
import { PROFILE } from '@/data/profile';
import { SOCIAL_LINKS } from '@/data/socialLinks';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { Badge } from '@/components/ui/Badge';
import { GitHubIcon, LinkedInIcon } from '@/components/ui/BrandIcons';
import SpotlightCard from '@/components/reactbits/SpotlightCard';
import Magnet from '@/components/reactbits/Magnet';
import StarBorder from '@/components/reactbits/StarBorder';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/cn';

const SOCIAL_ICONS = {
  email: Mail,
  github: GitHubIcon,
  linkedin: LinkedInIcon,
} as const;

const INQUIRY_TOPICS = [
  'Frontend / React Role',
  'Full-Stack MERN Role',
  'n8n & AI Automation',
  'Freelance / Project Inquiry',
] as const;

export function ContactSection() {
  const reducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string>(INQUIRY_TOPICS[0]);

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `${selectedTopic} — Portfolio Inquiry`
  )}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: mailto link remains directly clickable
    }
  };

  return (
    <SectionWrapper
      id="contact"
      eyebrow="Contact"
      title="Let's build something reliable together"
      subtitle="Open to full-stack / frontend engineering roles, React & MERN consulting, and practical workflow automation projects."
      className="pb-28"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Primary Contact CTA */}
        <SpotlightCard
          spotlightColor="#38bdf8"
          intensity={0.2}
          proximity={240}
          borderGlow={0.8}
          className="cosmic-spotlight rounded-2xl p-6 sm:p-8 lg:col-span-7"
          data-gsap="reveal-block"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-xs uppercase tracking-wider text-indigo-300">
              Direct Contact
            </p>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-200">
              <span className="animate-status-pulse h-2 w-2 rounded-full bg-emerald-400" />
              Open to Opportunities
            </span>
          </div>

          <h3 className="mt-3 font-display text-2xl font-semibold text-white">
            Reach out via email
          </h3>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-slate-300">
            Select a topic to pre-fill your email subject, or copy my email address directly.
          </p>

          {/* Interactive topic selector pills */}
          <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Select inquiry topic">
            {INQUIRY_TOPICS.map((topic) => {
              const active = selectedTopic === topic;
              return (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setSelectedTopic(topic)}
                  aria-pressed={active}
                  className={cn(
                    'rounded-full border px-3.5 py-1.5 font-mono text-xs transition-all',
                    active
                      ? 'border-sky-400/60 bg-sky-500/20 text-sky-100 shadow-[0_0_16px_rgba(56,189,248,0.18)]'
                      : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-indigo-400/35 hover:text-white'
                  )}
                >
                  {topic}
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Magnet padding={55} magnetStrength={3.5} disabled={reducedMotion}>
              <StarBorder
                as="a"
                href={mailtoHref}
                color="#38bdf8"
                trailColor="#818cf8"
                backgroundColor="#4f46e5"
                textColor="#ffffff"
                borderColor="rgba(129, 140, 248, 0.45)"
                radius={9999}
                duration={3.5}
                stars={2}
                sparkle={!reducedMotion}
                className="group px-6 py-3 text-sm font-semibold shadow-[0_0_24px_rgba(99,102,241,0.35)]"
              >
                <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                <span>Email {PROFILE.email}</span>
              </StarBorder>
            </Magnet>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-indigo-400/45 hover:bg-indigo-500/10"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-indigo-300" aria-hidden="true" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>

          {/* Resume download verification notice */}
          <div className="mt-8 rounded-xl border border-white/10 bg-[#060a1b]/70 p-4">
            <div className="flex items-start gap-3">
              <FileText
                className="mt-0.5 h-4 w-4 shrink-0 text-indigo-300"
                aria-hidden="true"
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-medium text-white">Resume PDF</p>
                  {PROFILE.resumeAsset.isVerifiedPublic ? (
                    <a
                      href={PROFILE.resumeAsset.path}
                      download="Mohammad_Sahil_Resume.pdf"
                      className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/40 bg-sky-500/15 px-3.5 py-1.5 text-xs font-medium text-sky-200 transition-colors hover:border-sky-300/70 hover:bg-sky-500/25 hover:text-white"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      Download Resume
                    </a>
                  ) : (
                    <Badge variant="subtle">Pending Verification</Badge>
                  )}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  {PROFILE.resumeAsset.note}
                </p>
              </div>
            </div>
          </div>
        </SpotlightCard>

        {/* Profiles & verification status */}
        <div className="flex flex-col gap-4 lg:col-span-5" data-gsap="reveal-block">
          {SOCIAL_LINKS.map((link) => {
            const Icon = SOCIAL_ICONS[link.id];

            if (link.verified && link.href) {
              return (
                <a
                  key={link.id}
                  href={link.href}
                  target={link.id === 'email' ? undefined : '_blank'}
                  rel={link.id === 'email' ? undefined : 'noopener noreferrer'}
                  className="block rounded-2xl focus-visible:outline-none"
                >
                  <SpotlightCard
                    spotlightColor="#38bdf8"
                    intensity={0.18}
                    proximity={200}
                    borderGlow={0.75}
                    className="cosmic-spotlight rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-500/15 text-indigo-200">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-white">{link.label}</p>
                          <p className="text-xs text-slate-300">{link.displayValue}</p>
                        </div>
                      </div>
                      <Badge variant="core">Verified</Badge>
                    </div>
                  </SpotlightCard>
                </a>
              );
            }

            return (
              <SpotlightCard
                key={link.id}
                spotlightColor="#6366f1"
                intensity={0.12}
                proximity={200}
                borderGlow={0.45}
                className="cosmic-spotlight rounded-2xl p-5 opacity-85"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{link.label}</p>
                      <p className="text-xs text-slate-400">{link.displayValue}</p>
                      {link.placeholderNote && (
                        <p className="mt-1.5 flex items-center gap-1 text-[11px] text-slate-500">
                          <ShieldAlert className="h-3 w-3 shrink-0" aria-hidden="true" />
                          <span>{link.placeholderNote}</span>
                        </p>
                      )}
                    </div>
                  </div>
                  <Badge variant="subtle">Placeholder</Badge>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
