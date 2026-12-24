import { ButtonHTMLAttributes, ReactNode } from 'react';
import Link, { type LinkProps } from 'next/link';
import { Check, Loader2 } from 'lucide-react';
import { cn } from 'shared/utils/cn';

type ButtonColor = 'primary' | 'secondary' | 'neutral';
type ButtonVariant = 'ghost' | 'filled';
type ButtonSize = 'large' | 'medium';

// Figma Button(4022:11): Color × Style × Size × State, Glow·Leading/Trailing Icon 속성
const SIZE: Record<ButtonSize, string> = {
  large: 'text-body-1 px-6 py-3',
  medium: 'text-body-2 px-5 py-2'
};

// Ghost는 Hover·Pressed에서 브랜드색 Tint, Filled는 surface-base Overlay를 12%·24%로 덮는다.
const COLOR: Record<ButtonVariant, Record<ButtonColor, string>> = {
  ghost: {
    primary: 'bg-surface-card text-brand-primary-cta before:bg-brand-primary-cta',
    secondary: 'bg-surface-card text-brand-secondary-light before:bg-brand-secondary',
    neutral: 'bg-surface-card text-fg-primary before:bg-surface-inverse'
  },
  filled: {
    primary: 'bg-brand-primary-cta text-fg-on-brand before:bg-surface-base',
    secondary: 'bg-brand-secondary text-fg-primary before:bg-surface-base',
    neutral: 'bg-surface-inverse text-fg-on-brand before:bg-surface-base'
  }
};

const GLOW: Record<ButtonColor, string> = {
  primary: 'shadow-[0_0_20px_var(--color-brand-primary-cta)]',
  secondary: 'shadow-[0_0_20px_var(--color-brand-secondary)]',
  neutral: 'shadow-[0_0_20px_var(--color-surface-inverse)]'
};

interface ButtonStyleProps {
  color?: ButtonColor;
  variant?: ButtonVariant;
  size?: ButtonSize;
  glow?: boolean;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = ButtonStyleProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'color'> & { href?: undefined };
type ButtonAsLink = ButtonStyleProps & LinkProps & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'color' | 'href'>;

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const { color = 'primary', variant = 'ghost', size = 'large', glow = false, leadingIcon, trailingIcon, className, children, ...rest } = props;

  const classes = cn(
    'relative inline-flex w-fit items-center justify-center gap-2 overflow-hidden rounded-full whitespace-nowrap transition-colors duration-300',
    "before:pointer-events-none before:absolute before:inset-0 before:opacity-0 before:transition-opacity before:duration-300 before:content-['']",
    'hover:before:opacity-12 active:before:opacity-24 disabled:pointer-events-none disabled:opacity-40',
    SIZE[size],
    COLOR[variant][color],
    glow && GLOW[color],
    className
  );

  const content = (
    <>
      {leadingIcon && <span className="relative flex size-6 items-center justify-center">{leadingIcon}</span>}
      <span className="relative">{children}</span>
      {trailingIcon && <span className="relative flex size-6 items-center justify-center">{trailingIcon}</span>}
    </>
  );

  if (rest.href !== undefined) {
    return (
      <Link {...(rest as LinkProps & React.AnchorHTMLAttributes<HTMLAnchorElement>)} className={classes}>
        {content}
      </Link>
    );
  }

  const { type = 'button', ...buttonProps } = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={type} {...buttonProps} className={classes}>
      {content}
    </button>
  );
}

interface SaveButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  isPending?: boolean;
}
export function SaveButton({ isPending, children, disabled, type = 'submit', className = '', ...props }: SaveButtonProps) {
  return (
    <button
      disabled={disabled || isPending}
      type={type}
      className={cn`flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-500 py-4 font-bold text-white transition-all hover:bg-emerald-600 disabled:bg-slate-300 ${className}`}
      {...props}
    >
      {isPending ? <Loader2 size={18} className="animate-spin" /> : <Check size={18} />}
      {isPending ? '처리 중...' : children}
    </button>
  );
}
