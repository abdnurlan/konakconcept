'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import clsx from 'clsx';
import MagneticLink from './MagneticLink';

const navItems = [
  { label: 'Fəlsəfə', anchor: '#brand' },
  { label: 'Kolleksiyalar', anchor: '#categories' },
  { label: 'Seçilmişlər', anchor: '#featured' },
  { label: 'Showroom', anchor: '#showroom' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion() ?? false;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleEscape);
    };
  }, [menuOpen]);

  const resolvedItems = useMemo(
    () =>
      navItems.map((item) => ({
        ...item,
        href: pathname === '/' ? item.anchor : `/${item.anchor}`,
      })),
    [pathname]
  );

  const showroomHref = pathname === '/' ? '#showroom' : '/#showroom';

  return (
    <>
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-6"
      >
        <motion.div
          layout={!reduceMotion}
          transition={{ layout: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }}
          className={clsx(
            'mx-auto flex w-full items-center justify-between overflow-hidden rounded-full border transition-all duration-700 md:px-6',
            scrolled
              ? 'max-w-[1120px] border-white/40 bg-[rgba(255,250,245,0.84)] px-4 py-2.5 shadow-[0_22px_60px_rgba(33,20,12,0.16)] backdrop-blur-2xl'
              : 'max-w-[1600px] border-white/20 bg-[rgba(255,250,245,0.18)] px-4 py-3 backdrop-blur-md'
          )}
        >
          <motion.div
            layout={!reduceMotion}
            className="absolute inset-y-0 left-0 hidden w-28 bg-[linear-gradient(90deg,rgba(255,255,255,0.22),transparent)] lg:block"
            animate={{ opacity: scrolled ? 0.8 : 0.25 }}
            transition={{ duration: 0.5 }}
          />

          <Link href="/" className="relative z-10 flex items-center gap-3">
            <motion.span
              layout={!reduceMotion}
              className="font-serif font-semibold tracking-tight text-charcoal"
              animate={{
                fontSize: scrolled ? '1.6rem' : '1.95rem',
              }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              Konak
            </motion.span>
            <motion.div
              animate={{
                opacity: scrolled ? 0.78 : 1,
                y: scrolled ? -1 : 0,
              }}
              transition={{ duration: 0.45 }}
              className="flex flex-col"
            >
              <span className="text-[10px] uppercase tracking-[0.38em] text-stone md:text-[11px]">
                Concept
              </span>
              <motion.span
                initial={false}
                animate={{
                  height: scrolled ? 0 : 'auto',
                  opacity: scrolled ? 0 : 1,
                  marginTop: scrolled ? 0 : 4,
                }}
                transition={{ duration: 0.4 }}
                className="hidden overflow-hidden text-[0.58rem] uppercase tracking-[0.28em] text-charcoal/38 lg:block"
              >
                Cinematic showroom
              </motion.span>
            </motion.div>
          </Link>

          <motion.nav
            layout={!reduceMotion}
            animate={{
              gap: scrolled ? '1.35rem' : '2rem',
            }}
            transition={{ duration: 0.45 }}
            className="hidden items-center lg:flex"
          >
            {resolvedItems.map((item) => (
              <motion.div
                key={item.label}
                animate={{
                  opacity: scrolled ? 0.74 : 1,
                  y: scrolled ? -1 : 0,
                }}
                transition={{ duration: 0.4 }}
              >
                <Link
                  href={item.href}
                  className="text-[0.78rem] uppercase tracking-[0.24em] text-charcoal/72 transition-colors duration-500 hover:text-charcoal"
                >
                  {item.label}
                </Link>
              </motion.div>
            ))}
          </motion.nav>

          <motion.div
            layout={!reduceMotion}
            animate={{
              scale: scrolled ? 0.92 : 1,
              opacity: scrolled ? 0.92 : 1,
            }}
            transition={{ duration: 0.45 }}
            className="hidden md:block"
          >
            <MagneticLink
              href={showroomHref}
              variant={scrolled ? 'solid' : 'ghost'}
              className={clsx(
                'min-w-[11rem] transition-all duration-500',
                scrolled ? 'min-w-[9.75rem]' : 'min-w-[11rem]'
              )}
            >
              {scrolled ? 'Showroom' : 'Showroom turu'}
            </MagneticLink>
          </motion.div>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Menyunu bağla' : 'Menyunu aç'}
            className={clsx(
              'relative z-50 flex items-center justify-center rounded-full border text-charcoal backdrop-blur-lg transition-all duration-500 lg:hidden',
              scrolled
                ? 'h-10 w-10 border-white/28 bg-[rgba(255,250,245,0.7)]'
                : 'h-12 w-12 border-white/20 bg-[rgba(255,250,245,0.25)]'
            )}
          >
            <motion.span
              animate={{
                rotate: menuOpen ? 45 : 0,
                y: menuOpen ? 4 : -3,
              }}
              className="absolute h-px w-5 bg-current"
            />
            <motion.span
              animate={{ opacity: menuOpen ? 0 : 1 }}
              className="absolute h-px w-5 bg-current"
            />
            <motion.span
              animate={{
                rotate: menuOpen ? -45 : 0,
                y: menuOpen ? 4 : 3,
              }}
              className="absolute h-px w-5 bg-current"
            />
          </button>
        </motion.div>
      </motion.header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-[rgba(14,10,8,0.38)] backdrop-blur-xl lg:hidden"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-4 bottom-4 top-24 rounded-[2rem] border border-white/18 bg-[linear-gradient(180deg,rgba(250,244,236,0.97),rgba(243,232,220,0.92))] px-6 py-8 shadow-[0_30px_90px_rgba(16,10,8,0.28)]"
            >
              <div className="flex h-full flex-col justify-between">
                <div className="space-y-8">
                  <div>
                    <span className="eyebrow text-stone">Navigasiya</span>
                  </div>
                  <div className="space-y-5">
                    {resolvedItems.map((item, index) => (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, x: -18 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.08, duration: 0.45 }}
                      >
                        <Link
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          className="font-serif text-[2.1rem] leading-none text-charcoal"
                        >
                          {item.label}
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="rounded-[1.75rem] border border-black/8 bg-white/35 p-5">
                    <p className="text-[0.72rem] uppercase tracking-[0.28em] text-stone">
                      Bakı showroom
                    </p>
                    <p className="mt-3 max-w-[18rem] text-sm leading-7 text-charcoal/76">
                      Materialı toxunaraq seçin, ölçünü məkanınıza uyğunlaşdırın və
                      kompozisiyanı birlikdə quraq.
                    </p>
                  </div>
                  <MagneticLink
                    href={showroomHref}
                    className="w-full"
                  >
                    Görüş planlaşdırın
                  </MagneticLink>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
