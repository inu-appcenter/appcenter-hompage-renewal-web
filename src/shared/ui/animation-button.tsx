'use client';
import { motion } from 'motion/react';
import Link from 'next/link';
import type { LinkProps } from 'next/link';
import { cn } from 'shared/utils/cn';

export function AnimationButton({ children, className, ...props }: { children: React.ReactNode; className?: string } & LinkProps & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <Link {...props} className="group relative inline-block w-fit overflow-hidden rounded-[60px] p-0.5 shadow-[0_0_16px_var(--color-brand-primary-cta)]">
      <motion.div
        style={{ willChange: 'transform' }}
        animate={{ rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute inset-[-200%] z-0 bg-[conic-gradient(from_0deg,var(--color-brand-primary-cta)_60%,#ffffff_85%,var(--color-brand-primary-cta)_100%)]"
      />
      <div
        className={cn('bg-surface-card group-hover:bg-surface-elevated relative flex items-center justify-center rounded-[60px] px-3.5 py-2 transition-colors duration-300 sm:px-8 sm:py-4', className)}
      >
        {children}
      </div>
    </Link>
  );
}
