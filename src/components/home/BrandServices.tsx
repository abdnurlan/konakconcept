'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import SectionReveal from '@/components/SectionReveal';
import { brandPhrases, craftsmanshipPillars } from '@/lib/data';

export default function BrandServices() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section className="section-shell overflow-hidden bg-[#1b1410] text-warm-white">
      <div className="light-beam left-[-6%] top-[12%] h-72 w-72 opacity-45" />
      <div className="light-beam bottom-[-8%] right-[-3%] h-96 w-96 opacity-30" />

      <div className="container-premium relative z-10">
        <div className="grid gap-12 xl:grid-cols-[0.92fr_1.08fr] xl:gap-16">
          <SectionReveal className="xl:sticky xl:top-28 xl:self-start">
            <span className="eyebrow text-white/54">Craftsmanship</span>
            <h2 className="display-lg mt-6 max-w-[11ch] text-white">
              {brandPhrases.craftsmanship}
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-white/64 md:text-lg">
              {brandPhrases.craftsmanshipSub}
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
              <div className="panel-dark rounded-[2rem] p-5">
                <p className="text-[0.7rem] uppercase tracking-[0.28em] text-white/42">
                  Material library
                </p>
                <p className="mt-4 font-serif text-[1.9rem] leading-none text-white">
                  Toxunaraq seçim
                </p>
                <p className="mt-3 text-sm leading-7 text-white/58">
                  Showroom daxilində parça, ağac və rəng tonları məkan işığına uyğun seçilir.
                </p>
              </div>

              <div className="overflow-hidden rounded-[2rem] border border-white/12">
                <div className="relative aspect-[1.1]">
                  <Image
                    src="https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1400&q=80"
                    alt="Premium parça və tekstura makro görünüşü"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1279px) 100vw, 40vw"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,12,10,0.04),rgba(17,12,10,0.66)_100%)]" />
                </div>
              </div>
            </div>
          </SectionReveal>

          <div className="space-y-5">
            {craftsmanshipPillars.map((pillar, index) => (
              <SectionReveal key={pillar.title} delay={index * 0.08}>
                <motion.article
                  whileHover={reduceMotion ? undefined : { y: -4 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="panel-dark rounded-[2rem] p-6 md:p-7"
                >
                  <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                    <div className="max-w-2xl">
                      <p className="text-[0.7rem] uppercase tracking-[0.28em] text-white/42">
                        {pillar.eyebrow}
                      </p>
                      <h3 className="mt-4 font-serif text-[clamp(1.7rem,2.8vw,2.8rem)] leading-[0.98] text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-4 text-sm leading-7 text-white/60 md:text-[0.98rem]">
                        {pillar.description}
                      </p>
                    </div>
                    <div className="rounded-full border border-white/12 bg-white/4 px-4 py-3 text-[0.7rem] uppercase tracking-[0.24em] text-white/58">
                      {pillar.metric}
                    </div>
                  </div>
                </motion.article>
              </SectionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
