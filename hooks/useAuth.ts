import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { api } from '@/lib/api';
import { getErrorMessage } from '@/lib/errors';
import type {
  ChangePasswordInput,
  ForgotPasswordInput,
  LoginInput,
  RegisterInput,
  ResetPasswordInput,
} from '@/lib/validations/auth';
import type { User } from '@/types/user';

// Auth calls give up after 15s so a dead hotspot shows an error instead of a
// button that spins forever.
const AUTH_TIMEOUT_MS = 15_000;

export function useLogin() {
  const router = useRouter();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: LoginInput) =>
      (await api.post<{ user: User }>('/auth/login', data, { timeout: AUTH_TIMEOUT_MS })).data,
    onSuccess: ({ user }) => {
      queryClient.setQueryData(['me'], user);
      toast.success(`Welcome back, ${user.name.split(' ')[0]}`);
      // replace() instead of push() + refresh(): no Back button to the login
      // form and no second round trip before the dashboard starts rendering.
      router.replace('/dashboard');
    },
    onError: (e) => toast.error(getErrorMessage(e, 'Login failed')),
  });
}

export function useRegister() {
  const router = useRouter();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ name, email, password }: RegisterInput) => {
      await api.post('/auth/register', { name, email, password }, { timeout: AUTH_TIMEOUT_MS });
      // Sign straight in so creating an account lands you in the dashboard
      // instead of asking for the same password a second time.
      try {
        const session = await api.post<{ user: User }>(
          '/auth/login',
          { email, password },
          { timeout: AUTH_TIMEOUT_MS },
        );
        return session.data.user;
      } catch {
        return null;
      }
    },
    onSuccess: (user) => {
      if (user) {
        queryClient.setQueryData(['me'], user);
        toast.success('Account created — you are signed in.');
        router.replace('/dashboard');
        return;
      }
      toast.success('Account created. Please sign in.');
      router.replace('/login');
    },
    onError: (e) => toast.error(getErrorMessage(e, 'Registration failed')),
  });
}

export function useForgotPassword() {
  return useMutation({
    mutationFn: async ({ email }: ForgotPasswordInput) =>
      (
        await api.post<{ ok: boolean; resetUrl?: string | null }>(
          '/auth/forgot-password',
          { email },
          { timeout: AUTH_TIMEOUT_MS },
        )
      ).data,
  });
}

export function useResetPassword() {
  const router = useRouter();
  return useMutation({
    mutationFn: async ({ token, password }: ResetPasswordInput) => {
      await api.post(
        '/auth/reset-password',
        { token, password },
        { timeout: AUTH_TIMEOUT_MS },
      );
    },
    onSuccess: () => {
      toast.success('Password updated. Sign in with your new password.');
      // The reset does not open a session, so the user signs in again.
      router.replace('/login');
    },
    onError: (e) => toast.error(getErrorMessage(e, 'Could not reset your password')),
  });
}

export function useLogout() {
  const router = useRouter();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      await api.post('/auth/logout', undefined, { timeout: AUTH_TIMEOUT_MS });
    },
    onSettled: () => {
      queryClient.clear();
      router.replace('/login');
      router.refresh();
    },
    onError: (e) => toast.error(getErrorMessage(e, 'Could not sign out')),
  });
}

export function useChangePassword() {
  return useMutation({
    mutationFn: async (data: ChangePasswordInput) => {
      await api.post(
        '/auth/change-password',
        {
          currentPassword: data.currentPassword,
          newPassword: data.newPassword,
        },
        { timeout: AUTH_TIMEOUT_MS },
      );
    },
    onSuccess: () => toast.success('Password updated. Use it the next time you sign in.'),
    onError: (e) => toast.error(getErrorMessage(e, 'Could not change your password')),
  });
}
