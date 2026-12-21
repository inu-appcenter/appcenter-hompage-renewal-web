import { HTMLAttributes } from 'react';
import { cn } from 'shared/utils/cn';

type BadgeTone = 'brand' | 'neutral' | 'subtle';
type BadgeVariant = 'outline' | 'filled';

// Figma Badge(4183:648): Tone × Style × Rounded
const TONE: Record<BadgeVariant, Record<BadgeTone, string>> = {
  outline: {
    brand: 'border border-brand-primary-cta bg-surface-card text-brand-primary-cta',
    neutral: 'border border-line-muted bg-surface-card text-fg-subtle',
    subtle: 'border border-line-default bg-surface-default text-fg-tertiary'
  },
  filled: {
    brand: 'bg-surface-neutral text-brand-primary-light',
    neutral: 'bg-surface-neutral text-fg-subtle',
    subtle: 'bg-surface-elevated text-fg-tertiary'
  }
};

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  variant?: BadgeVariant;
  rounded?: boolean;
}

export function Badge({ tone = 'brand', variant = 'outline', rounded = true, className, ...props }: BadgeProps) {
  return <span className={cn('text-caption-2 inline-flex w-fit items-center px-3 py-1.5 whitespace-nowrap', rounded && 'rounded-full', TONE[variant][tone], className)} {...props} />;
}
