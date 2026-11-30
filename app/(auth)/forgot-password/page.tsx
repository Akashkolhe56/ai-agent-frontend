'use client';

import Link from 'next/link';
import { useState } from 'react';
import { isAxiosError } from 'axios';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { ArrowLeft, ArrowRight, KeyRound, Loader2, Mail, Send } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useForgotPassword } from '@/hooks/useAuth';
import { getErrorMessage } from '@/lib/errors';
import { forgotPasswordSchema, type ForgotPasswordInput } from '@/lib/validations/auth';
import { cn } from '@/lib/utils';

// Statuses that mean "this backend has no reset route" rather than a bad email.
const NO_RESET_ROUTE = [404, 405, 501];

function errorMessage(error: unknown) {
  if (isAxiosError(error)) {
    const status = error.response?.status;
    if (status && NO_RESET_ROUTE.includes(status)) {
      return 'Password reset is not set up for this workspace yet. Ask an administrator to reset your password for you.';
    }
    if (error.request && !error.response) {
      return 'Cannot reach the server. Check your connection and try again.';
    }
  }
  return getErrorMessage(error, 'Could not start the password reset');
}

export default function ForgotPasswordPage() {
  const forgot = useForgotPassword();
  const [sentTo, setSentTo] = useState<{ email: string; resetUrl: string | null } | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordInput>({ resolver: zodResolver(forgotPasswordSchema) });

  if (sentTo) {
    return (
      <div className="relative overflow-hidden rounded-2xl border bg-card/90 p-6 shadow-xl backdrop-blur sm:p-8">
        <div aria-hidden className="bg-brand-gradient absolute inset-x-0 top-0 h-1" />

        <span className="flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand-1">
          <Send className="size-5" />
        </span>
        <h1 className="mt-5 text-2xl font-semibold tracking-tight">Check your inbox</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          If an account exists for{' '}
          <span className="font-medium text-foreground">{sentTo.email}</span>, a reset link is on its
          way. The link expires in 30 minutes.
        </p>

        {sentTo.resetUrl && (
          <div className="mt-4 rounded-lg border border-amber-300/40 bg-amber-400/10 px-3 py-2 text-xs text-amber-900 dark:text-amber-200">
            <p className="font-medium">No mail service in this environment</p>
            <p className="mt-1 break-all">
              The link is also in the server log. Open it:{' '}
              <a
                href={sentTo.resetUrl}
                className="font-medium underline underline-offset-2"
              >
                {sentTo.resetUrl}
              </a>
            </p>
          </div>
        )}

        <Link
          href="/login"
          className={cn(
            buttonVariants(),
            'bg-brand-gradient shadow-brand mt-6 h-10 w-full text-white hover:brightness-105',
          )}
        >
          Back to sign in
          <ArrowRight className="size-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border bg-card/90 p-6 shadow-xl backdrop-blur sm:p-8">
      <div aria-hidden className="bg-brand-gradient absolute inset-x-0 top-0 h-1" />

      <span className="flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand-1">
        <KeyRound className="size-5" />
      </span>
      <h1 className="mt-5 text-2xl font-semibold tracking-tight">Reset your password</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Enter the email you signed up with and we&apos;ll send a reset link.
      </p>

      <form
        onSubmit={handleSubmit((values) =>
          forgot.mutate(values, {
            onSuccess: (data) => setSentTo({ email: values.email, resetUrl: data.resetUrl ?? null }),
          }),
        )}
        noValidate
        className="mt-6 space-y-4"
      >
        <div className="space-y-2">
          <Label htmlFor="email">Work email</Label>
          <div className="relative">
            <Mail className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="email"
              type="email"
              autoComplete="email"
              autoFocus
              placeholder="you@company.com"
              className="h-10 pl-9"
              aria-invalid={!!errors.email}
              {...register('email')}
            />
          </div>
          {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
        </div>

        <Button
          type="submit"
          className="bg-brand-gradient shadow-brand h-10 w-full text-white hover:brightness-105"
          disabled={forgot.isPending}
        >
          {forgot.isPending ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Sending…
            </>
          ) : (
            <>
              Send reset link
              <ArrowRight className="size-4" />
            </>
          )}
        </Button>

        {forgot.isError && (
          <p
            role="alert"
            className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive"
          >
            {errorMessage(forgot.error)}
          </p>
        )}
      </form>

      <p className="mt-5 text-center text-sm text-muted-foreground">
        <Link
          href="/login"
          className="inline-flex items-center gap-1.5 font-medium text-foreground underline underline-offset-4"
        >
          <ArrowLeft className="size-3.5" />
          Back to sign in
        </Link>
      </p>
    </div>
  );
}
