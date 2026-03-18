'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionReveal from '@/components/SectionReveal';
import { brandPhrases, categories, Category } from '@/lib/data';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

function CategoryCard({
  category,
  compact = false,
  reduceMotion = false,
}: {
  category: Category;
  compact?: boolean;
  reduceMotion?: boolean;
}) {
  return (
    <motion.div
      whileHover={
        reduceMotion
          ? undefined
          : compact
            ? { y: -4 }
            : { y: -8, rotateX: 2, rotateY: -2 }
      }
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
      style={compact ? undefined : { transformStyle: 'preserve-3d' }}
    >
      <Link
        href={`/category/${category.slug}`}
        className="group ambient-border grain-card relative block h-full overflow-hidden rounded-[2rem] border border-white/30 bg-white/14"
      >
        <div className="absolute inset-0">
          <Image
            src={category.image}
            alt={category.name}
            fill
            className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
            sizes={compact ? '(max-width: 1024px) 100vw, 50vw' : '38vw'}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(13,10,8,0.12),rgba(13,10,8,0.48)_55%,rgba(13,10,8,0.88)_100%)]" />
          <div className="tilt-sheen" />
        </div>

        <div className="absolute inset-x-[8%] bottom-[20%] top-auto z-10 hidden md:block">
          <motion.div
            whileHover={reduceMotion ? undefined : { y: -8, rotate: -1.2 }}
            transition={{ duration: 0.45 }}
            className="relative ml-auto w-[44%] drop-shadow-[0_25px_45px_rgba(11,8,7,0.38)]"
          >
            <Image
              src={category.floatingImage}
              alt={`${category.name} üçün seçilmiş məhsul`}
              width={720}
              height={720}
              className="h-auto w-full object-contain"
            />
          </motion.div>
        </div>

        <div className="relative z-20 flex h-full flex-col justify-between p-6 md:p-8">
          <div className="flex items-center justify-between gap-3">
            <span className="rounded-full border border-white/18 bg-white/10 px-3 py-1 text-[0.68rem] uppercase tracking-[0.24em] text-white/78 backdrop-blur-md">
              {category.eyebrow}
            </span>
            <span className="text-[0.68rem] uppercase tracking-[0.24em] text-white/56">
              {category.productCount} model
            </span>
          </div>

          <div className="max-w-[18rem]">
            <h3 className="font-serif text-[clamp(2rem,4vw,4rem)] leading-[0.95] text-white">
              {category.name}
            </h3>
            <p className="mt-3 text-sm leading-7 text-white/72 md:text-[0.95rem]">
              {category.ambience}
            </p>
            <div className="mt-6 inline-flex items-center gap-3 text-[0.72rem] uppercase tracking-[0.28em] text-white/78">
              <span>Kəşf et</span>
              <span className="h-px w-12 bg-current transition-transform duration-500 group-hover:scale-x-125" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function CategoryShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopViewportRef = useRef<HTMLDivElement>(null);
  const desktopTrackRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion() ?? false;

  useGSAP(
    () => {
      if (reduceMotion) return;

      const mm = gsap.matchMedia();

      mm.add('(min-width: 1280px)', () => {
        if (!desktopViewportRef.current || !desktopTrackRef.current) return;

        const getDistance = () =>
          desktopTrackRef.current
            ? -(desktopTrackRef.current.scrollWidth - desktopViewportRef.current!.offsetWidth)
            : 0;

        gsap.to(desktopTrackRef.current, {
          x: getDistance,
          ease: 'none',
          scrollTrigger: {
            trigger: desktopViewportRef.current,
            start: 'top top+=88',
            end: () =>
              `+=${Math.max(
                desktopTrackRef.current!.scrollWidth -
                  desktopViewportRef.current!.offsetWidth +
                  window.innerHeight * 0.45,
                window.innerHeight
              )}`,
            scrub: 1.1,
            pin: true,
            invalidateOnRefresh: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [reduceMotion] }
  );

  return (
    <section className="section-shell bg-[#eee2d2]" id="categories" ref={sectionRef}>
      <div className="container-premium">
        <SectionReveal className="max-w-[66rem]">
          <span className="eyebrow">Kolleksiya showroomu</span>
          <h2 className="display-lg mt-6 max-w-[12ch]">
            {brandPhrases.categories}
          </h2>
          <p className="copy-lg mt-6 max-w-3xl">
            {brandPhrases.categoriesSub}
          </p>
        </SectionReveal>
      </div>

      <div className="mt-14 hidden xl:block">
        <div
          ref={desktopViewportRef}
          className="relative h-[78vh] overflow-hidden"
        >
          <div
            ref={desktopTrackRef}
            className="flex h-full w-max gap-7 px-[max(2rem,4vw)]"
          >
            {categories.map((category) => (
              <div key={category.id} className="h-full w-[34rem] flex-shrink-0">
                <CategoryCard category={category} reduceMotion={reduceMotion} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container-premium mt-12 hidden md:block xl:hidden">
        <div className="grid gap-6 md:grid-cols-2">
          {categories.map((category, index) => (
            <SectionReveal
              key={category.id}
              delay={index * 0.08}
              className={index === 0 ? 'md:col-span-2' : ''}
            >
              <div className={index === 0 ? 'h-[34rem]' : 'h-[29rem]'}>
                <CategoryCard
                  category={category}
                  compact
                  reduceMotion={reduceMotion}
                />
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>

      <div className="mobile-snap mt-10 flex gap-5 overflow-x-auto px-4 pb-2 md:hidden">
        {categories.map((category, index) => (
          <SectionReveal
            key={category.id}
            delay={index * 0.08}
            className="min-w-[84vw] flex-none"
          >
            <div className="h-[32rem] min-w-[84vw]">
              <CategoryCard
                category={category}
                compact
                reduceMotion={reduceMotion}
              />
            </div>
          </SectionReveal>
        ))}
      </div>
    </section>
  );
}
