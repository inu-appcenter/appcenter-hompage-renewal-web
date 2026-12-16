import { ButtonHTMLAttributes } from 'react';
import { cn } from 'shared/utils/cn';

interface TabProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
}

// Figma Tab(4225:879): State=Active/Inactive/Hover. 하단 2px 선으로 선택 표시
export function Tab({ active = false, className, type = 'button', ...props }: TabProps) {
  return (
    <button
      type={type}
      role="tab"
      aria-selected={active}
      className={cn(
        'text-title-2 border-b-2 px-4 py-3 whitespace-nowrap transition-colors',
        active ? 'border-brand-primary-cta text-brand-primary-cta' : 'text-fg-muted hover:text-fg-primary border-transparent',
        className
      )}
      {...props}
    />
  );
}
