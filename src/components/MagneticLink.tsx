'use client';

import Link from 'next/link';
import clsx from 'clsx';
import { motion, useReducedMotion } from 'framer-motion';
import { useRef, useState } from 'react';

interface MagneticLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  variant?: 'solid' | 'ghost';
  showArrow?: boolean;
}

export default function MagneticLink({
  href,
  children,
  className,
  variant = 'solid',
  showArrow = true,
}: MagneticLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduceMotion = useReducedMotion() ?? false;
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [allowMagnetism] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  const handleMove = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!allowMagnetism || !ref.current || reduceMotion) return;

    const rect = ref.current.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 18;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 14;
    setOffset({ x, y });
  };

  const reset = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <Link
      ref={ref}
      href={href}
      className={clsx(
        'premium-button',
        variant === 'solid' ? 'premium-button--solid' : 'premium-button--ghost',
        className
      )}
      onMouseMove={handleMove}
      onMouseLeave={reset}
    >
      <motion.span
        className="relative z-10 flex items-center gap-3"
        animate={allowMagnetism && !reduceMotion ? offset : { x: 0, y: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 16, mass: 0.5 }}
      >
        <span>{children}</span>
        {showArrow ? (
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.6}
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        ) : null}
      </motion.span>
    </Link>
  );
}
