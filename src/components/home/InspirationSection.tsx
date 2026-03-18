'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from 'framer-motion';
import SectionReveal from '@/components/SectionReveal';
import { brandPhrases, inspirationFrames } from '@/lib/data';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const layoutClasses = [
  'lg:col-span-7',
  'lg:col-span-5 lg:translate-y-16',
  'lg:col-span-4 lg:-translate-y-10',
  'lg:col-span-8',
];

export default function InspirationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion() ?? false;

  useGSAP(
    () => {
      if (reduceMotion) return;

      gsap.utils.toArray<HTMLElement>('[data-depth]').forEach((element) => {
        const depth = Number(element.dataset.depth) || 0;
        gsap.to(element, {
          yPercent: -depth,
          ease: 'none',
          scrollTrigger: {
            trigger: element,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    },
    { scope: sectionRef, dependencies: [reduceMotion] }
  );

  return (
    <section className="section-shell overflow-hidden bg-[#f2e8dc]" ref={sectionRef}>
      <div className="container-premium">
        <SectionReveal className="grid gap-8 lg:grid-cols-[0.86fr_1.14fr] lg:items-end">
          <div>
            <span className="eyebrow">İnteryer ilhamı</span>
            <h2 className="display-lg mt-6 max-w-[10ch]">
              {brandPhrases.inspiration}
            </h2>
          </div>
          <p className="copy-lg max-w-2xl">
            {brandPhrases.inspirationSub}
          </p>
        </SectionReveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          {inspirationFrames.map((frame, index) => (
            <SectionReveal
              key={frame.title}
              delay={index * 0.08}
              className={layoutClasses[index]}
            >
              <article className="grain-card panel-glass overflow-hidden rounded-[2rem] border border-white/45">
                <div className="relative aspect-[1.1] overflow-hidden md:aspect-[1.02]">
                  <div
                    data-depth={frame.depth}
                    className="absolute inset-[-6%]"
                  >
                    <Image
                      src={frame.image}
                      alt={frame.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1023px) 100vw, 50vw"
                    />
                  </div>
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(20,14,12,0.6)_100%)]" />
                </div>

                <div className="space-y-4 p-6 md:p-7">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[0.7rem] uppercase tracking-[0.28em] text-charcoal/44">
                      Atmosfer səhnəsi
                    </span>
                    <span className="rounded-full border border-black/8 px-3 py-1 text-[0.68rem] uppercase tracking-[0.22em] text-charcoal/42">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="font-serif text-[clamp(1.7rem,2.8vw,2.9rem)] leading-[0.98] text-charcoal">
                    {frame.title}
                  </h3>
                  <p className="max-w-lg text-sm leading-7 text-charcoal/62 md:text-[0.98rem]">
                    {frame.caption}
                  </p>
                </div>
              </article>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
