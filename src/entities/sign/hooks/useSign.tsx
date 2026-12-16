'use client';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { signApi } from '../api';
import { toast } from 'sonner';

export const useSignActions = () => {
  const queryClient = useQueryClient();
  const router = useRouter();

  const adminLoginMutation = useMutation({
    mutationFn: signApi.login,
    onSuccess: () => {
      router.push('/admin/home');
    }
    // 실패 메시지는 로그인 화면이 입력란 아래에 보여 준다.
  });

  const memberLoginMutation = useMutation({
    mutationFn: signApi.login,
    onSuccess: () => {
      router.push('/member/home');
    }
  });

  const adminLogoutMutation = useMutation({
    mutationFn: signApi.logout,
    onSuccess: () => {
      queryClient.clear();
      router.replace('/login');
    }
  });

  const memberLogoutMutation = useMutation({
    mutationFn: signApi.logout,
    onSuccess: () => {
      queryClient.clear();
      router.replace('/login');
    }
  });

  const logoutMutation = useMutation({
    mutationFn: signApi.logout,
    onSuccess: () => {
      queryClient.clear();
      router.replace('/login');
    }
  });

  const signupMutation = useMutation({
    mutationFn: signApi.signup
  });

  const changePasswordMutation = useMutation({
    mutationFn: signApi.changePassword,
    onSuccess: () => {
      toast.success('비밀번호가 성공적으로 변경되었습니다');
    },
    onError: (error) => toast.error(error.message || '비밀번호 변경에 실패했습니다.')
  });

  return { adminLoginMutation, adminLogoutMutation, memberLoginMutation, memberLogoutMutation, logoutMutation, signupMutation, changePasswordMutation };
};
