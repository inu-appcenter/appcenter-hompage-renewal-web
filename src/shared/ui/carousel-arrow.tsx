import { ButtonHTMLAttributes } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from 'shared/utils/cn';

interface CarouselArrowProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  direction: 'prev' | 'next';
}

// Figma CarouselArrow(4084:499): Direction=Prev/Next
export function CarouselArrow({ direction, className, type = 'button', ...props }: CarouselArrowProps) {
  const Icon = direction === 'prev' ? ChevronLeft : ChevronRight;
  return (
    <button
      type={type}
      aria-label={direction === 'prev' ? '이전' : '다음'}
      className={cn(
        'border-line-default bg-surface-elevated text-fg-primary hover:border-line-subtle flex size-12 shrink-0 items-center justify-center rounded-full border transition-colors disabled:pointer-events-none disabled:opacity-40',
        className
      )}
      {...props}
    >
      <Icon className="size-6" />
    </button>
  );
}
