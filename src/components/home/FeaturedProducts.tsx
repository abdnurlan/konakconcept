'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import MagneticLink from '@/components/MagneticLink';
import SectionReveal from '@/components/SectionReveal';
import { brandPhrases, products } from '@/lib/data';

const layoutClasses = [
  'xl:col-span-7 xl:row-span-2',
  'xl:col-span-5',
  'xl:col-span-3',
  'xl:col-span-4',
];

export default function FeaturedProducts() {
  const [spotlight, setSpotlight] = useState({ x: 60, y: 28 });
  const reduceMotion = useReducedMotion() ?? false;
  const featuredProducts = products.slice(0, 4);

  return (
    <section
      className="section-shell overflow-hidden bg-[#f8f3eb]"
      id="featured"
      onMouseMove={(event) => {
        if (reduceMotion) return;
        const target = event.currentTarget.getBoundingClientRect();
        setSpotlight({
          x: ((event.clientX - target.left) / target.width) * 100,
          y: ((event.clientY - target.top) / target.height) * 100,
        });
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 hidden xl:block"
        style={{
          background: reduceMotion
            ? undefined
            : `radial-gradient(44rem circle at ${spotlight.x}% ${spotlight.y}%, rgba(255,255,255,0.84), transparent 52%)`,
        }}
      />

      <div className="container-premium relative z-10">
        <SectionReveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="eyebrow">Seçilmiş kompozisiyalar</span>
            <h2 className="display-lg mt-6 max-w-[10ch]">
              {brandPhrases.featured}
            </h2>
          </div>
          <p className="copy-lg max-w-xl">
            {brandPhrases.featuredSub}
          </p>
        </SectionReveal>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-12 xl:auto-rows-[16rem]">
          {featuredProducts.map((product, index) => (
            <SectionReveal
              key={product.id}
              delay={index * 0.08}
              className={layoutClasses[index]}
            >
              <Link
                href={`/product/${product.slug}`}
                className="group block h-full"
              >
                <motion.article
                  whileHover={reduceMotion ? undefined : { y: -6 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="grain-card relative h-full overflow-hidden rounded-[2rem] border border-white/45 bg-white/30 shadow-[0_24px_70px_rgba(33,20,12,0.1)]"
                >
                  <div className="absolute inset-0">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-[1300ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08]"
                      sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 35vw"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(18,13,10,0.66)_100%)]" />
                  </div>

                  <div className="absolute inset-x-5 top-5 flex items-center justify-between md:inset-x-6 md:top-6">
                    <span className="panel-glass rounded-full px-4 py-2 text-[0.68rem] uppercase tracking-[0.24em] text-charcoal/72">
                      {product.category}
                    </span>
                    <span className="panel-glass rounded-full px-4 py-2 text-[0.68rem] uppercase tracking-[0.24em] text-charcoal/72">
                      {product.mood}
                    </span>
                  </div>

                  <div className="absolute inset-x-5 bottom-5 md:inset-x-6 md:bottom-6">
                    <div className="panel-glass rounded-[1.5rem] p-5 md:p-6">
                      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                        <div className="max-w-md">
                          <h3 className="font-serif text-[clamp(1.75rem,2.5vw,2.8rem)] leading-[0.96] text-charcoal">
                            {product.name}
                          </h3>
                          <p className="mt-3 max-w-md text-sm leading-7 text-charcoal/66">
                            {product.note}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-[0.72rem] uppercase tracking-[0.24em] text-charcoal/46">
                            {product.material}
                          </p>
                          <p className="mt-3 font-serif text-2xl text-charcoal">
                            {product.price} ₼
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              </Link>
            </SectionReveal>
          ))}
        </div>

        <SectionReveal delay={0.3} className="mt-10 flex justify-center md:justify-end">
          <MagneticLink href="/category/yumsaq-mebel" variant="ghost">
            Bütün məhsulları açın
          </MagneticLink>
        </SectionReveal>
      </div>
    </section>
  );
}
