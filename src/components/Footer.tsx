import Link from 'next/link';
import { brandPhrases, categories } from '@/lib/data';

const studioLinks = [
  { label: 'Fəlsəfə', href: '/#brand' },
  { label: 'Kolleksiyalar', href: '/#categories' },
  { label: 'Seçilmişlər', href: '/#featured' },
  { label: 'Showroom', href: '/#showroom' },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#120d0a] pb-10 pt-24 text-warm-white">
      <div className="light-beam left-[-10%] top-0 h-64 w-64 opacity-40" />
      <div className="light-beam bottom-[-10%] right-[-8%] h-80 w-80 opacity-30" />

      <div className="container-premium relative z-10">
        <div className="grid gap-14 border-b border-white/10 pb-14 lg:grid-cols-[1.2fr_0.7fr_0.7fr_0.9fr]">
          <div className="max-w-xl">
            <span className="eyebrow text-white/60">Konak Concept</span>
            <h2 className="mt-6 font-serif text-[clamp(2.6rem,5vw,4.6rem)] leading-[0.94] tracking-[-0.04em]">
              Məkanla danışan sakit lüks.
            </h2>
            <p className="mt-6 max-w-lg text-base leading-8 text-white/68">
              {brandPhrases.footer}
            </p>
          </div>

          <div>
            <h3 className="text-[0.78rem] uppercase tracking-[0.28em] text-white/40">
              Studio
            </h3>
            <div className="mt-5 space-y-3">
              {studioLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="block text-sm text-white/72 transition-colors duration-300 hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[0.78rem] uppercase tracking-[0.28em] text-white/40">
              Kolleksiyalar
            </h3>
            <div className="mt-5 space-y-3">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={`/category/${category.slug}`}
                  className="block text-sm text-white/72 transition-colors duration-300 hover:text-white"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[0.78rem] uppercase tracking-[0.28em] text-white/40">
              Əlaqə
            </h3>
            <div className="mt-5 space-y-3 text-sm leading-7 text-white/72">
              <p>Bakı şəhəri, Nəsimi rayonu</p>
              <a href="tel:+994120000000" className="block transition-colors hover:text-white">
                +994 12 000 00 00
              </a>
              <a
                href="mailto:hello@konakconcept.az"
                className="block transition-colors hover:text-white"
              >
                hello@konakconcept.az
              </a>
              <p>Hər gün 10:00 - 20:00</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5 pt-8 text-xs tracking-[0.18em] text-white/38 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Konak Concept. Bütün hüquqlar qorunur.</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/#brand" className="transition-colors hover:text-white/72">
              Məxfilik siyasəti
            </Link>
            <Link href="/#showroom" className="transition-colors hover:text-white/72">
              Showroom görüşü
            </Link>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-white/72"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
