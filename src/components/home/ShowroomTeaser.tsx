'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import MagneticLink from '@/components/MagneticLink';
import SectionReveal from '@/components/SectionReveal';
import { brandPhrases } from '@/lib/data';

export default function ShowroomTeaser() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section className="section-shell overflow-hidden bg-[#120d0a]" id="showroom">
      <div className="light-beam left-[-4%] top-[12%] h-[24rem] w-[24rem] opacity-34" />
      <div className="light-beam right-[-6%] bottom-[0%] h-[28rem] w-[28rem] opacity-26" />

      <div className="container-premium relative z-10">
        <div className="grid gap-10 xl:grid-cols-[0.96fr_1.04fr] xl:items-center">
          <SectionReveal direction="left">
            <div className="max-w-2xl">
              <span className="eyebrow text-white/54">Showroom təcrübəsi</span>
              <h2 className="mt-6 font-serif text-[clamp(2.8rem,5.2vw,5.6rem)] leading-[0.94] tracking-[-0.05em] text-white">
                {brandPhrases.showroomSub}
              </h2>
              <p className="mt-6 max-w-xl text-base leading-8 text-white/62 md:text-lg">
                {brandPhrases.showroom}
                {': '}
                materialı canlı görün, işıq altında ton fərqini hiss edin və
                məkan ölçülərinə uyğun kompozisiyanı komandamızla birlikdə qurun.
              </p>

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                <div className="panel-dark rounded-[1.75rem] p-5">
                  <p className="text-[0.7rem] uppercase tracking-[0.26em] text-white/42">
                    Ünvan
                  </p>
                  <p className="mt-3 text-sm leading-7 text-white/72">
                    {brandPhrases.showroomAddress}
                  </p>
                </div>
                <div className="panel-dark rounded-[1.75rem] p-5">
                  <p className="text-[0.7rem] uppercase tracking-[0.26em] text-white/42">
                    Rejim
                  </p>
                  <p className="mt-3 text-sm leading-7 text-white/72">
                    Hər gün 10:00 - 20:00
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <MagneticLink href="mailto:hello@konakconcept.az">
                  Görüş təyin edin
                </MagneticLink>
                <MagneticLink href="/category/yumsaq-mebel" variant="ghost">
                  Kolleksiyanı açın
                </MagneticLink>
              </div>
            </div>
          </SectionReveal>

          <SectionReveal direction="right" delay={0.1}>
            <motion.div
              whileHover={reduceMotion ? undefined : { y: -6 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="grain-card relative overflow-hidden rounded-[2.4rem] border border-white/12 shadow-[0_34px_90px_rgba(6,4,3,0.28)]"
            >
              <div className="relative aspect-[0.92]">
                <Image
                  src="/images/category-wardrobes.png"
                  alt="Konak Concept showroom interyeri"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1279px) 100vw, 52vw"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,10,8,0.08),rgba(15,10,8,0.68)_100%)]" />
              </div>

              <div className="absolute inset-x-5 top-5 md:inset-x-6 md:top-6">
                <div className="panel-glass rounded-full px-4 py-2 text-[0.68rem] uppercase tracking-[0.24em] text-charcoal/72">
                  Bakı showroom
                </div>
              </div>

              <div className="absolute inset-x-5 bottom-5 md:inset-x-6 md:bottom-6">
                <div className="panel-glass rounded-[1.6rem] p-5 md:p-6">
                  <p className="text-[0.72rem] uppercase tracking-[0.26em] text-charcoal/46">
                    Canlı təcrübə
                  </p>
                  <p className="mt-3 font-serif text-[clamp(1.65rem,2.4vw,2.6rem)] leading-[0.98] text-charcoal">
                    İşıq, tekstura və ölçünü bir kadrda hiss edin.
                  </p>
                  <p className="mt-3 max-w-md text-sm leading-7 text-charcoal/62">
                    Desktop üçün daha dərin imersiv səhnə, tablet üçün balanslı iki
                    sütun, mobil üçün isə böyük toxunma hədəfləri və yığcam ritm.
                  </p>
                </div>
              </div>
            </motion.div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
