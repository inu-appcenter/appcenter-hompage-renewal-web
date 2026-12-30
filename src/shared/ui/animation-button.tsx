import Link from 'next/link';
import type { LinkProps } from 'next/link';
import { cn } from 'shared/utils/cn';
import { DitherBeam } from './dither-beam';

export function AnimationButton({ children, className, ...props }: { children: React.ReactNode; className?: string } & LinkProps & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <Link
      {...props}
      className={cn(
        'bg-surface-card hover:bg-surface-elevated relative inline-flex w-fit items-center justify-center overflow-hidden rounded-full px-4 py-2.5 whitespace-nowrap transition-colors duration-300 sm:px-8.5 sm:py-4.5',
        className
      )}
    >
      <DitherBeam />
      <span className="relative">{children}</span>
    </Link>
  );
}
