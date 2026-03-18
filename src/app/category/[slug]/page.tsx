'use client';

import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { categories, products } from '@/lib/data';
import SectionReveal from '@/components/SectionReveal';

export default function CategoryPage() {
  const params = useParams();
  const slug = params.slug as string;

  const category = categories.find((c) => c.slug === slug) || categories[0];
  const categoryProducts = products.filter(
    (p) => p.categorySlug === slug
  );
  // If no products match this category, show all as mockup
  const displayProducts =
    categoryProducts.length > 0 ? categoryProducts : products;

  return (
    <>
      {/* Category Hero */}
      <section className="relative h-[70vh] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={category.image}
            alt={category.name}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-deep/80 via-deep/30 to-deep/10" />
        </div>

        <div className="relative z-10 h-full flex flex-col justify-end container-premium pb-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              href="/"
              className="text-xs tracking-[0.2em] uppercase text-warm-white/60 mb-4 block hover:text-warm-white transition-colors duration-500"
            >
              ← Ana səhifə
            </Link>
            <h1 className="font-serif text-5xl md:text-7xl text-warm-white font-medium mb-4">
              {category.name}
            </h1>
            <p className="text-lg text-warm-white/70 max-w-lg">
              {category.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Bar (Visual Only) */}
      <section className="py-6 bg-ivory border-b border-sand/40 sticky top-0 z-30 glass">
        <div className="container-premium flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="text-sm text-charcoal font-medium">
              {displayProducts.length} məhsul
            </span>
            <div className="hidden md:flex items-center gap-4">
              {['Hamısı', 'Yeni', 'Populyar', 'Endirimli'].map((filter) => (
                <button
                  key={filter}
                  className="text-sm text-stone hover:text-charcoal transition-colors duration-300 px-3 py-1.5 rounded-full first:bg-charcoal first:text-warm-white"
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
          <button className="text-sm text-stone flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 7.5L7.5 3m0 0L12 7.5M7.5 3v13.5m13.5-4.5L16.5 16.5m0 0L12 12m4.5 4.5V4.5" />
            </svg>
            Sıralama
          </button>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 md:py-24 bg-ivory">
        <div className="container-premium">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {displayProducts.map((product, i) => (
              <SectionReveal key={product.id} delay={i * 0.08}>
                <Link href={`/product/${product.slug}`}>
                  <motion.article
                    className="group cursor-pointer"
                    whileHover={{ y: -6 }}
                    transition={{
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <div className="relative aspect-[4/5] mb-5 overflow-hidden bg-sand/20">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <span className="bg-charcoal/80 text-warm-white text-xs tracking-widest uppercase px-6 py-3 backdrop-blur-sm">
                          Ətraflı bax
                        </span>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-[11px] tracking-[0.2em] uppercase text-stone">
                        {product.category}
                      </span>
                      <h3 className="font-serif text-xl text-charcoal group-hover:text-walnut transition-colors duration-500">
                        {product.name}
                      </h3>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-stone">
                          {product.material}
                        </span>
                        <span className="text-base font-medium text-charcoal">
                          {product.price} ₼
                        </span>
                      </div>
                    </div>
                  </motion.article>
                </Link>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
