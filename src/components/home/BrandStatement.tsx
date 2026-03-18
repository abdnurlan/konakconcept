'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { brandPhrases } from '@/lib/data';

export default function BrandStatement() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [42, -22]);
  const opacity = useTransform(scrollYProgress, [0.1, 0.45, 0.85], [0.45, 1, 0.74]);

  return (
    <section
      ref={sectionRef}
      className="section-shell overflow-hidden bg-[#19120e] text-warm-white"
    >
      <div className="light-beam left-[-10%] top-[6%] h-80 w-80 opacity-35" />
      <div className="light-beam right-[-4%] top-[18%] h-[28rem] w-[28rem] opacity-28" />

      <div className="container-premium relative z-10">
        <motion.div
          style={{ y, opacity }}
          className="mx-auto max-w-5xl text-center"
        >
          <span className="eyebrow justify-center text-white/54">
            Emotional quote
          </span>
          <h2 className="mt-8 font-serif text-[clamp(2.7rem,6.6vw,6.4rem)] leading-[0.94] tracking-[-0.05em] text-white">
            {brandPhrases.quote}
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-white/60 md:text-lg">
            Bu səbəbdən Konak rəng və ölçüdən əvvəl hissi kurasiya edir. Məhsul
            seçimləri məkanın necə qarşılayacağına, necə sakitləşdirəcəyinə və
            necə yadda qalacağına görə edilir.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
