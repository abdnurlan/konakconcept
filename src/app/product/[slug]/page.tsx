'use client';

import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { products } from '@/lib/data';
import SectionReveal from '@/components/SectionReveal';

export default function ProductPage() {
  const params = useParams();
  const slug = params.slug as string;

  const product = products.find((p) => p.slug === slug) || products[0];
  const relatedProducts = products
    .filter((p) => p.id !== product.id)
    .slice(0, 3);

  return (
    <>
      {/* Product Detail */}
      <section className="pt-32 pb-20 md:pb-32 bg-ivory">
        <div className="container-premium">
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mb-10"
          >
            <div className="flex items-center gap-2 text-sm text-stone">
              <Link
                href="/"
                className="hover:text-charcoal transition-colors duration-300"
              >
                Ana səhifə
              </Link>
              <span>/</span>
              <Link
                href={`/category/${product.categorySlug}`}
                className="hover:text-charcoal transition-colors duration-300"
              >
                {product.category}
              </Link>
              <span>/</span>
              <span className="text-charcoal">{product.name}</span>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
            {/* Gallery */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative aspect-square overflow-hidden bg-sand/20 image-hover-zoom">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              {/* Thumbnail strip (visual) */}
              <div className="flex gap-3 mt-4">
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    className={`relative aspect-square w-20 overflow-hidden cursor-pointer border-2 ${
                      i === 0
                        ? 'border-charcoal'
                        : 'border-transparent hover:border-sand'
                    } transition-colors duration-300`}
                  >
                    <Image
                      src={product.image}
                      alt={`${product.name} view ${i + 1}`}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-center"
            >
              <span className="text-xs tracking-[0.3em] uppercase text-stone mb-3">
                {product.category}
              </span>
              <h1 className="font-serif text-4xl md:text-5xl text-charcoal mb-4">
                {product.name}
              </h1>
              <p className="text-2xl font-medium text-walnut mb-8">
                {product.price} ₼
              </p>

              <p className="text-stone leading-relaxed mb-8">
                {product.description}
              </p>

              {/* Specs */}
              <div className="border-t border-sand/40 pt-8 mb-8 space-y-4">
                <div className="flex items-center justify-between py-2 border-b border-sand/20">
                  <span className="text-sm text-stone">Material</span>
                  <span className="text-sm text-charcoal">{product.material}</span>
                </div>
                {product.dimensions && (
                  <div className="flex items-center justify-between py-2 border-b border-sand/20">
                    <span className="text-sm text-stone">Ölçülər</span>
                    <span className="text-sm text-charcoal">
                      {product.dimensions}
                    </span>
                  </div>
                )}
                {product.colors && (
                  <div className="flex items-center justify-between py-2 border-b border-sand/20">
                    <span className="text-sm text-stone">Rənglər</span>
                    <span className="text-sm text-charcoal">
                      {product.colors.join(', ')}
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between py-2 border-b border-sand/20">
                  <span className="text-sm text-stone">Zəmanət</span>
                  <span className="text-sm text-charcoal">2 il</span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  className="flex-1 bg-charcoal text-warm-white px-8 py-4 text-sm tracking-widest uppercase hover:bg-walnut transition-colors duration-700"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Səbətə əlavə et
                </motion.button>
                <motion.button
                  className="flex-1 border border-charcoal text-charcoal px-8 py-4 text-sm tracking-widest uppercase hover:bg-charcoal hover:text-warm-white transition-all duration-700"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Zəng sifariş et
                </motion.button>
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap items-center gap-6 mt-8 pt-8 border-t border-sand/40">
                <div className="flex items-center gap-2 text-stone">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
                  </svg>
                  <span className="text-xs">Pulsuz çatdırılma</span>
                </div>
                <div className="flex items-center gap-2 text-stone">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                  </svg>
                  <span className="text-xs">2 il zəmanət</span>
                </div>
                <div className="flex items-center gap-2 text-stone">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l-5.1-5.1a2.25 2.25 0 010-3.182l.71-.71a2.25 2.25 0 013.182 0l2.788 2.789 2.788-2.789a2.25 2.25 0 013.182 0l.71.71a2.25 2.25 0 010 3.182l-5.1 5.1a2.25 2.25 0 01-3.182 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 21h16" />
                  </svg>
                  <span className="text-xs">Pulsuz quraşdırılma</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="container-premium">
          <SectionReveal>
            <h2 className="font-serif text-3xl md:text-4xl text-charcoal mb-12">
              Bənzər məhsullar
            </h2>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedProducts.map((p, i) => (
              <SectionReveal key={p.id} delay={i * 0.1}>
                <Link href={`/product/${p.slug}`}>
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
                        src={p.image}
                        alt={p.name}
                        fill
                        className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                        sizes="33vw"
                      />
                    </div>
                    <h3 className="font-serif text-xl text-charcoal group-hover:text-walnut transition-colors duration-500 mb-1">
                      {p.name}
                    </h3>
                    <span className="text-base font-medium text-charcoal">
                      {p.price} ₼
                    </span>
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
