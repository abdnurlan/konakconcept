'use client';

import { motion } from 'framer-motion';
import SectionReveal from '@/components/SectionReveal';
import { brandPhrases, philosophyPillars } from '@/lib/data';

export default function PhilosophySection() {
  return (
    <section className="section-shell" id="brand">
      <div className="container-premium">
        <div className="grid gap-12 xl:grid-cols-[0.9fr_1.1fr] xl:gap-16">
          <SectionReveal className="xl:sticky xl:top-28 xl:self-start">
            <span className="eyebrow">Brend fəlsəfəsi</span>
            <h2 className="display-lg mt-6 max-w-[11ch]">
              {brandPhrases.philosophy}
            </h2>
            <p className="copy-lg mt-6 max-w-xl">
              {brandPhrases.philosophySub}
            </p>
          </SectionReveal>

          <div className="grid gap-5 md:grid-cols-2">
            {philosophyPillars.map((pillar, index) => (
              <SectionReveal
                key={pillar.index}
                delay={index * 0.08}
                className={index === 2 ? 'md:col-span-2' : ''}
              >
                <motion.article
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="panel-glass grain-card h-full rounded-[2rem] border border-white/50 p-6 md:p-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-serif text-4xl leading-none text-charcoal/26">
                      {pillar.index}
                    </span>
                    <span className="rounded-full border border-black/8 px-3 py-1 text-[0.68rem] uppercase tracking-[0.24em] text-charcoal/46">
                      Konak note
                    </span>
                  </div>
                  <h3 className="mt-8 font-serif text-[clamp(1.7rem,2vw,2.45rem)] leading-[0.98] text-charcoal">
                    {pillar.title}
                  </h3>
                  <p className="mt-4 max-w-xl text-sm leading-7 text-charcoal/66 md:text-[0.97rem]">
                    {pillar.description}
                  </p>
                </motion.article>
              </SectionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
