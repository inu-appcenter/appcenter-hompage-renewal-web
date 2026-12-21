'use client';

import { Suspense, useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff, Loader2, Lock, User } from 'lucide-react';
import { useSignActions } from 'entities/sign';
import { Button } from 'shared/ui/button';
import { SegmentedControl } from 'shared/ui/segmented-control';
import { TextField } from 'shared/ui/text-field';
import { AuthErrorHandler } from './Components';

type LoginType = 'member' | 'admin';
type FieldErrors = { id?: string; password?: string };

const LOGIN_TABS = [
  { value: 'member', label: '구성원' },
  { value: 'admin', label: '관리자' }
] as const;

const MISMATCH_MESSAGE = '아이디 또는 비밀번호가 일치하지 않습니다';

// Figma Login / Desktop / 개선안(4291:970), 오류(4296:1062), 불일치(4297:1143)
export function SignInPage() {
  const [loginType, setLoginType] = useState<LoginType>('member');
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});

  const { memberLoginMutation, adminLoginMutation } = useSignActions();
  const mutation = loginType === 'member' ? memberLoginMutation : adminLoginMutation;
  const isPending = memberLoginMutation.isPending || adminLoginMutation.isPending;

  const resetServerError = () => {
    memberLoginMutation.reset();
    adminLoginMutation.reset();
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: FieldErrors = {
      id: id.trim() ? undefined : '아이디를 입력해 주세요',
      password: password ? undefined : '비밀번호를 입력해 주세요'
    };
    setErrors(nextErrors);
    resetServerError();
    if (nextErrors.id || nextErrors.password) return;
    mutation.mutate({ id, password });
  };

  const passwordError = errors.password ?? (mutation.isError ? MISMATCH_MESSAGE : undefined);

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center px-6 pt-30 pb-16 sm:min-h-0 sm:pt-71.75 sm:pb-30.5">
      <Suspense fallback={null}>
        <AuthErrorHandler setLoginType={setLoginType} />
      </Suspense>

      <div className="flex w-full max-w-120 flex-col items-center gap-10">
        <div className="flex flex-col items-center gap-2 text-center">
          <h1 className="text-brand-page-title font-product-design text-fg-primary">
            LOG<span className="text-brand-primary-cta">IN</span>
          </h1>
          <p className="text-body-5 text-fg-caption">IT Innovation LAB {loginType === 'member' ? '구성원' : '관리자'} 계정으로 로그인하세요</p>
        </div>

        <form onSubmit={onSubmit} noValidate className="flex w-full flex-col items-center gap-6">
          <SegmentedControl
            aria-label="로그인 유형"
            options={LOGIN_TABS}
            value={loginType}
            onChange={(value) => {
              setLoginType(value);
              setErrors({});
              resetServerError();
            }}
          />

          <div className="flex w-full flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label htmlFor="login-id" className="text-caption-2 text-fg-subtle pl-3">
                ID
              </label>
              <TextField
                id="login-id"
                shape="pill"
                icon={<User />}
                type="text"
                autoComplete="username"
                value={id}
                onChange={(e) => {
                  setId(e.target.value);
                  setErrors((prev) => ({ ...prev, id: undefined }));
                  resetServerError();
                }}
                placeholder={loginType === 'member' ? '구성원 아이디' : '관리자 아이디'}
                error={Boolean(errors.id)}
                message={errors.id}
                messageClassName="pl-3"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="login-password" className="text-caption-2 text-fg-subtle pl-3">
                Password
              </label>
              <TextField
                id="login-password"
                shape="pill"
                icon={<Lock />}
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setErrors((prev) => ({ ...prev, password: undefined }));
                  resetServerError();
                }}
                placeholder="비밀번호"
                error={Boolean(passwordError)}
                message={passwordError}
                messageClassName="pl-3"
                trailing={
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? '비밀번호 숨기기' : '비밀번호 보기'}
                    className="text-fg-faint hover:text-fg-primary flex size-6 shrink-0 items-center justify-center transition-colors"
                  >
                    {showPassword ? <EyeOff /> : <Eye />}
                  </button>
                }
              />
            </div>
          </div>

          <Button type="submit" color="primary" variant="filled" size="large" disabled={isPending} className="w-full">
            {isPending ? <Loader2 className="size-6 animate-spin" aria-label="로그인 중" /> : '로그인'}
          </Button>
        </form>

        <div className="flex flex-col items-center gap-5 py-6">
          <div className="flex items-center gap-2">
            <span className="text-caption-1 text-fg-muted">아직 계정이 없으신가요?</span>
            <Link href="/sign-up" className="text-caption-1 text-brand-primary-cta hover:underline">
              회원가입
            </Link>
          </div>

          <div className="text-caption-3 text-fg-subtle flex items-center gap-3">
            <Link href="/find-id" className="hover:text-fg-primary transition-colors">
              아이디 찾기
            </Link>
            <span className="bg-surface-neutral h-3 w-px" aria-hidden />
            <Link href="/find-password" className="hover:text-fg-primary transition-colors">
              비밀번호 찾기
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
