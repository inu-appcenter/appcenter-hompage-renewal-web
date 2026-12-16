'use client';
import { useId } from 'react';
import { motion } from 'motion/react';
import { cn } from 'shared/utils/cn';

interface SegmentedControlProps<T extends string> {
  options: ReadonlyArray<{ value: T; label: string }>;
  value: T;
  onChange: (value: T) => void;
  className?: string;
  'aria-label'?: string;
}

// Figma SegmentedControl(4299:1243) + SegmentItem(4299:1231, State=Active/Inactive)
export function SegmentedControl<T extends string>({ options, value, onChange, className, ...props }: SegmentedControlProps<T>) {
  const indicatorId = useId();

  return (
    <div role="tablist" aria-label={props['aria-label']} className={cn('bg-surface-elevated inline-flex w-fit rounded-full p-1', className)}>
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(option.value)}
            className={cn('text-body-1 relative rounded-full px-8 py-3 whitespace-nowrap transition-colors', active ? 'text-brand-primary-cta' : 'text-fg-muted hover:text-fg-primary')}
          >
            {active && <motion.span layoutId={indicatorId} className="bg-surface-card absolute inset-0 rounded-full" transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }} />}
            <span className="relative">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
