'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Loader2, Mail } from 'lucide-react';
import { toast } from 'sonner';
import { useRecruitmentActions } from 'entities/recruitment';
import { TextField } from 'shared/ui/text-field';
import { Button } from 'shared/ui/button';

export function NotifyForm({ title, description }: { title: string; description: string }) {
  const [email, setEmail] = useState('');
  const { postEmailMutation } = useRecruitmentActions();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email) {
      toast.error('이메일을 입력해주세요.');
      return;
    }
    postEmailMutation.mutate(email);
  };

  return (
    <div className="flex flex-col items-center gap-6 text-center sm:gap-10">
      <div className="flex flex-col gap-3">
        <h2 className="text-fg-primary text-title-1">{title}</h2>
        <p className="text-fg-muted text-body-4">{description}</p>
      </div>

      <AnimatePresence mode="wait">
        {postEmailMutation.isSuccess ? (
          <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center gap-2">
            <Check className="text-brand-primary-cta size-10" strokeWidth={1.5} aria-hidden="true" />
            <p className="text-brand-primary-cta text-body-1">알림 신청이 완료되었어요</p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -10 }}
            onSubmit={handleSubmit}
            className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center"
          >
            <TextField
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (postEmailMutation.isError) {
                  postEmailMutation.reset();
                }
              }}
              placeholder="이메일 주소"
              aria-label="이메일 주소"
              icon={<Mail className="size-6" />}
              disabled={postEmailMutation.isPending}
              error={postEmailMutation.isError}
              // 일단 에러면 등록된 이메일이라고 처리함 (추후 수정 필요)
              message={postEmailMutation.isError ? '이미 등록된 이메일입니다.' : undefined}
              containerClassName="min-w-0 text-left sm:w-96"
            />
            <Button
              type="submit"
              color="primary"
              variant="filled"
              size="large"
              disabled={postEmailMutation.isPending}
              leadingIcon={postEmailMutation.isPending ? <Loader2 className="size-5 animate-spin" aria-hidden="true" /> : undefined}
              className="w-full shrink-0 sm:w-auto"
            >
              {postEmailMutation.isPending ? '신청하는 중...' : '알림 받기'}
            </Button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
