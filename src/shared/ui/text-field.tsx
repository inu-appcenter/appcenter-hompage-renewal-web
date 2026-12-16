import { InputHTMLAttributes, ReactNode, useId } from 'react';
import { CircleAlert } from 'lucide-react';
import { cn } from 'shared/utils/cn';

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  icon?: ReactNode;
  /** 입력란 오른쪽에 붙는 요소(예: 비밀번호 보기 버튼). 오류 아이콘 앞에 놓인다. */
  trailing?: ReactNode;
  /** card: radius/card(20px), pill: 완전한 원형 */
  shape?: 'card' | 'pill';
  error?: boolean;
  message?: ReactNode;
  containerClassName?: string;
  messageClassName?: string;
}

// Figma TextField(4295:1063) + FieldMessage(4295:1084)
// State: Default·Focused(브랜드 테두리)·Filled·Error(state/error 테두리, 경고 아이콘)·Disabled(40%)
// 테두리는 inset ring으로 그려 포커스·오류 때 높이가 바뀌지 않게 한다(Figma는 54→58px).
export function TextField({ icon, trailing, shape = 'card', error = false, message, className, containerClassName, messageClassName, disabled, id, ...props }: TextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = message ? `${inputId}-message` : undefined;

  return (
    <div className={cn('flex w-full flex-col gap-2', containerClassName)}>
      <label
        htmlFor={inputId}
        className={cn(
          'bg-surface-elevated flex w-full items-center gap-4 px-4 py-3 transition-shadow ring-inset',
          shape === 'pill' ? 'rounded-full' : 'rounded-card',
          error ? 'ring-state-error ring-2' : 'focus-within:ring-brand-primary-cta focus-within:ring-2',
          disabled && 'opacity-40'
        )}
      >
        {icon && <span className="text-fg-faint flex size-6 shrink-0 items-center justify-center">{icon}</span>}
        <input
          id={inputId}
          disabled={disabled}
          aria-invalid={error || undefined}
          aria-describedby={messageId}
          className={cn('text-body-3 text-fg-primary placeholder:text-fg-faint min-w-0 flex-1 bg-transparent outline-none', className)}
          {...props}
        />
        {trailing}
        {error && <CircleAlert className="text-state-error size-6 shrink-0" aria-hidden />}
      </label>
      {message && (
        <FieldMessage id={messageId} tone={error ? 'error' : 'helper'} className={messageClassName}>
          {message}
        </FieldMessage>
      )}
    </div>
  );
}

export function FieldMessage({ tone = 'helper', id, className, children }: { tone?: 'error' | 'helper'; id?: string; className?: string; children: ReactNode }) {
  return (
    <p id={id} role={tone === 'error' ? 'alert' : undefined} className={cn('text-caption-2 pl-1', tone === 'error' ? 'text-state-error' : 'text-fg-muted', className)}>
      {children}
    </p>
  );
}
