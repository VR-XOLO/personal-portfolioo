import { useEffect, useRef } from 'react';
import { MotionConfig } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useWebGLSupport } from '@/hooks/useWebGLSupport';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import Particles from '@/components/reactbits/Particles';
import { StarfieldBackdrop } from '@/components/ui/StarfieldBackdrop';
import { ScrollProgressBar } from '@/components/ui/ScrollProgressBar';
import { SpaceLoader } from '@/components/ui/SpaceLoader';
import { BackToTop } from '@/components/ui/BackToTop';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { AIWorkSection } from '@/components/sections/AIWorkSection';
import { ContactSection } from '@/components/sections/ContactSection';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const activeSection = useActiveSection();
  const reducedMotion = useReducedMotion();
  const { supported: webglSupported, isConstrained } = useWebGLSupport();
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reducedMotion || !mainRef.current) return;

    const ctx = gsap.context(() => {
      const headers = gsap.utils.toArray<HTMLElement>('[data-gsap="section-header"]');
      headers.forEach((header) => {
        gsap.from(header, {
          y: 26,
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: header,
            start: 'top 88%',
            once: true,
          },
        });
      });

      const blocks = gsap.utils.toArray<HTMLElement>('[data-gsap="reveal-block"]');
      blocks.forEach((block) => {
        gsap.from(block, {
          y: 30,
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: block,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, mainRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#050816] text-[#eef2ff]">
        <SpaceLoader />

        {/* Persistent cosmic particle backdrop (React Bits WebGL Particles with 2D fallback) */}
        {webglSupported ? (
          <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 opacity-70">
            <Particles
              particleCount={isConstrained ? 55 : 115}
              particleSpread={12}
              speed={0.08}
              particleColors={['#818cf8', '#38bdf8', '#c084fc', '#e2e8f0']}
              particleBaseSize={85}
              alphaParticles
              twinkle={0.65}
              glow={0.45}
              hoverEffect="parallax"
              particleHoverFactor={0.6}
              drift="up"
              driftSpeed={0.06}
              paused={reducedMotion}
              pixelRatio={isConstrained ? 1 : 1.5}
            />
          </div>
        ) : (
          <StarfieldBackdrop />
        )}

        <ScrollProgressBar />
        <Navbar activeSection={activeSection} />

        <main id="main-content" ref={mainRef} className="relative z-10">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ExperienceSection />
          <ProjectsSection />
          <AIWorkSection />
          <ContactSection />
        </main>

        <Footer />
        <BackToTop />
      </div>
    </MotionConfig>
  );
}

export default App;
