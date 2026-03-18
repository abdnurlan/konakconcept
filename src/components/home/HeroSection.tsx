'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import MagneticLink from '@/components/MagneticLink';
import { brandPhrases, heroMetrics } from '@/lib/data';

const HeroCanvas = dynamic(() => import('./HeroCanvas'), { ssr: false });

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const particles = [
  { left: '12%', bottom: '18%', size: '0.55rem', duration: '9s', delay: '0s' },
  { left: '26%', bottom: '11%', size: '0.75rem', duration: '12s', delay: '1.2s' },
  { left: '44%', bottom: '21%', size: '0.45rem', duration: '10s', delay: '2.4s' },
  { left: '68%', bottom: '14%', size: '0.6rem', duration: '14s', delay: '1s' },
  { left: '82%', bottom: '8%', size: '0.85rem', duration: '11s', delay: '0.8s' },
];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion() ?? false;
  const [showCanvas, setShowCanvas] = useState(false);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.22,
  });

  const backgroundY = useTransform(
    smoothProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [0, 140]
  );
  const backgroundScale = useTransform(
    smoothProgress,
    [0, 1],
    reduceMotion ? [1, 1] : [1, 1.14]
  );
  const backgroundRotate = useTransform(
    smoothProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [0, -2.5]
  );
  const contentY = useTransform(
    smoothProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [0, -120]
  );
  const contentScale = useTransform(
    smoothProgress,
    [0, 1],
    reduceMotion ? [1, 1] : [1, 0.94]
  );
  const contentOpacity = useTransform(
    smoothProgress,
    [0, 0.65, 1],
    reduceMotion ? [1, 1, 1] : [1, 0.92, 0.32]
  );
  const mediaY = useTransform(
    smoothProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [0, 120]
  );
  const mediaRotate = useTransform(
    smoothProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [0, -7]
  );
  const mediaScale = useTransform(
    smoothProgress,
    [0, 0.45, 1],
    reduceMotion ? [1, 1, 1] : [1, 1.03, 0.92]
  );
  const beamsLeftY = useTransform(
    smoothProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [0, -90]
  );
  const beamsRightY = useTransform(
    smoothProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [0, 70]
  );
  const particlesY = useTransform(
    smoothProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [0, -72]
  );
  const metricsY = useTransform(
    smoothProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [0, -36]
  );
  const overlayOpacity = useTransform(smoothProgress, [0, 1], [0.72, 0.96]);
  const glowLayerY = useTransform(
    smoothProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [0, 48]
  );
  const leftBeamScale = useTransform(smoothProgress, [0, 1], [1, 1.22]);
  const rightBeamScale = useTransform(smoothProgress, [0, 1], [1, 1.14]);
  const haloScale = useTransform(smoothProgress, [0, 1], [1, 1.2]);
  const haloOpacity = useTransform(smoothProgress, [0, 1], [0.85, 0.45]);
  const chipLeftX = useTransform(smoothProgress, [0, 1], [0, -18]);
  const chipRightX = useTransform(smoothProgress, [0, 1], [0, 22]);
  const scrollCueOpacity = useTransform(
    smoothProgress,
    [0, 0.2, 0.45],
    reduceMotion ? [1, 1, 1] : [1, 0.85, 0]
  );
  const scrollCueY = useTransform(smoothProgress, [0, 1], [0, 30]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const syncCanvas = () => {
      setShowCanvas(mediaQuery.matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    };

    syncCanvas();
    mediaQuery.addEventListener('change', syncCanvas);
    return () => mediaQuery.removeEventListener('change', syncCanvas);
  }, []);

  useGSAP(
    () => {
      if (reduceMotion) return;

      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });

      intro
        .from('.hero-kicker', { opacity: 0, y: 30, duration: 0.9, delay: 0.2 })
        .from('.hero-title-line', {
          opacity: 0,
          yPercent: 120,
          duration: 1.1,
          stagger: 0.08,
        }, '-=0.45')
        .from('.hero-copy', { opacity: 0, y: 28, duration: 0.85 }, '-=0.7')
        .from('.hero-actions', { opacity: 0, y: 24, duration: 0.8 }, '-=0.55')
        .from('.hero-metric', {
          opacity: 0,
          y: 28,
          duration: 0.65,
          stagger: 0.08,
        }, '-=0.45')
        .from('.hero-media', { opacity: 0, scale: 0.94, duration: 1.2 }, '-=1');
    },
    { scope: sectionRef, dependencies: [reduceMotion] }
  );

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden pt-28 md:pt-32"
      id="top"
    >
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute inset-[-8%] scale-[1.02]"
          style={{
            y: backgroundY,
            scale: backgroundScale,
            rotate: backgroundRotate,
          }}
        >
          <Image
            src="/images/hero.png"
            alt="Konak Concept üçün premium interyer səhnəsi"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
        </motion.div>
        <motion.div
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(248,242,234,0.25),rgba(245,238,230,0.62)_48%,rgba(245,238,230,0.92)_100%)]"
          style={{ opacity: overlayOpacity }}
        />
        <motion.div
          className="absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,rgba(255,223,191,0.42),transparent_28%),radial-gradient(circle_at_16%_24%,rgba(255,244,230,0.32),transparent_25%)]"
          style={{ y: glowLayerY }}
        />
        <motion.div
          className="light-beam left-[12%] top-[18%] h-52 w-52 opacity-80"
          style={{ y: beamsLeftY, scale: leftBeamScale }}
        />
        <motion.div
          className="light-beam right-[6%] top-[8%] h-72 w-72 opacity-70"
          style={{ y: beamsRightY, scale: rightBeamScale }}
        />
        <motion.div style={{ y: particlesY }} className="absolute inset-0">
          {particles.map((particle) => (
            <span
              key={`${particle.left}-${particle.bottom}`}
              className="hero-particle"
              style={
                {
                  left: particle.left,
                  bottom: particle.bottom,
                  '--size': particle.size,
                  '--duration': particle.duration,
                  '--delay': particle.delay,
                } as React.CSSProperties
              }
            />
          ))}
        </motion.div>
      </div>

      <div className="container-premium relative z-10">
        <div className="grid min-h-[calc(100svh-8rem)] items-end gap-10 pb-12 md:pb-16 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-16 lg:pb-20">
          <motion.div
            style={{
              y: contentY,
              scale: contentScale,
              opacity: contentOpacity,
            }}
            className="max-w-[48rem]"
          >
            <span className="eyebrow hero-kicker">
              Bakı üçün kurasiya olunan premium interyer təcrübəsi
            </span>

            <div className="mt-6 overflow-hidden pb-2">
              <div className="hero-title-line display-xl">
                Məkanla
              </div>
            </div>
            <div className="overflow-hidden pb-2">
              <div className="hero-title-line display-xl">
                danışan lüks.
              </div>
            </div>

            <p className="hero-copy copy-lg mt-7 max-w-2xl lg:max-w-xl">
              {brandPhrases.heroSub}
            </p>

            <div className="hero-actions mt-8 flex flex-col gap-3 sm:flex-row">
              <MagneticLink href="#categories">
                {brandPhrases.cta}
              </MagneticLink>
              <MagneticLink href="#showroom" variant="ghost">
                {brandPhrases.secondaryCta}
              </MagneticLink>
            </div>

            <motion.div
              style={{ y: metricsY }}
              className="mt-10 grid gap-3 sm:grid-cols-3"
            >
              {heroMetrics.map((metric) => (
                <motion.div
                  key={metric.label}
                  className="hero-metric panel-glass rounded-[1.75rem] px-5 py-5"
                  whileHover={reduceMotion ? undefined : { y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="font-serif text-[clamp(1.7rem,3vw,2.6rem)] leading-none text-charcoal">
                    {metric.value}
                  </div>
                  <p className="mt-2 text-sm leading-6 text-charcoal/62">
                    {metric.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            ref={mediaRef}
            style={{
              y: mediaY,
              rotate: mediaRotate,
              scale: mediaScale,
            }}
            className="hero-media relative mx-auto w-full max-w-[36rem] lg:max-w-none"
          >
            <motion.div
              className="absolute inset-x-[8%] top-[8%] h-[68%] rounded-[50%] bg-[radial-gradient(circle,rgba(255,232,206,0.72),transparent_72%)] blur-3xl"
              style={{
                scale: haloScale,
                opacity: haloOpacity,
              }}
            />

            <motion.div
              className="hero-floating-chip absolute -left-3 top-[20%] z-20 hidden rounded-full border border-white/30 bg-[rgba(255,250,245,0.62)] px-4 py-3 text-[0.68rem] uppercase tracking-[0.28em] text-charcoal/62 shadow-[0_18px_40px_rgba(28,17,10,0.12)] backdrop-blur-xl lg:flex"
              animate={
                reduceMotion
                  ? undefined
                  : { y: [0, -10, 0], rotate: [0, -1.5, 0] }
              }
              transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                x: chipLeftX,
              }}
            >
              Warm light study
            </motion.div>

            <motion.div
              className="hero-floating-chip absolute -right-2 bottom-[16%] z-20 hidden rounded-[1.4rem] border border-white/24 bg-[rgba(255,250,245,0.58)] px-4 py-4 text-sm text-charcoal/68 shadow-[0_18px_40px_rgba(28,17,10,0.12)] backdrop-blur-xl md:block lg:max-w-[13rem]"
              animate={
                reduceMotion
                  ? undefined
                  : { y: [0, 12, 0], rotate: [0, 1.2, 0] }
              }
              transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                x: chipRightX,
              }}
            >
              Qoz, kətan və yumşaq kölgə qatları eyni səhnədə işləyir.
            </motion.div>

            <div className="ambient-border grain-card relative overflow-hidden rounded-[2rem] border border-white/30 bg-[rgba(255,250,245,0.16)] shadow-[0_32px_90px_rgba(42,26,16,0.14)] md:rounded-[2.5rem] lg:rounded-[3rem]">
              <div className="relative aspect-[0.92] md:aspect-[0.88]">
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(23,18,16,0.14))]" />

                {showCanvas ? (
                  <div className="absolute inset-[10%] hidden md:block">
                    <HeroCanvas />
                  </div>
                ) : null}

                <div className="absolute inset-x-5 top-5 flex justify-between md:inset-x-7 md:top-7">
                  <div className="panel-glass rounded-full px-4 py-2 text-[0.68rem] uppercase tracking-[0.24em] text-charcoal/72">
                    Editorial showroom
                  </div>
                  <div className="panel-glass rounded-full px-4 py-2 text-[0.68rem] uppercase tracking-[0.24em] text-charcoal/72">
                    3D ambient layer
                  </div>
                </div>

                <div className="absolute bottom-5 left-5 right-5 md:bottom-7 md:left-7 md:right-7">
                  <div className="panel-glass rounded-[1.5rem] px-5 py-5 md:px-6">
                    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                      <div>
                        <p className="text-[0.7rem] uppercase tracking-[0.28em] text-charcoal/48">
                          Atmosfer notu
                        </p>
                        <p className="mt-3 font-serif text-[clamp(1.4rem,3vw,2rem)] leading-none text-charcoal">
                          Axşam işığı üçün yumşaq kompozisiya
                        </p>
                      </div>
                      <p className="max-w-xs text-sm leading-6 text-charcoal/62">
                        Böyük ekranlarda dərin 3D qat, mobildə isə daha yığcam və oxunaqlı kompozisiya.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          style={{ opacity: scrollCueOpacity, y: scrollCueY }}
          className="flex items-center justify-center pb-8"
        >
          <div className="flex flex-col items-center gap-3 text-[0.68rem] uppercase tracking-[0.32em] text-charcoal/42">
            <span>Aşağı sürüşdürün</span>
            <div className="relative h-14 w-px overflow-hidden bg-charcoal/12">
              <span className="scroll-cue absolute left-0 top-0 h-7 w-px bg-charcoal/55" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
