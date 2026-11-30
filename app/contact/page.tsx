'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { api } from '@/lib/api';
import { getErrorMessage } from '@/lib/errors';

export default function ContactPage() {
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setLoading(true);
    try {
      await api.post('/contact', data);
      toast.success("Message sent. We'll get back to you soon.");
      form.reset();
    } catch (error) {
      toast.error(getErrorMessage(error, 'Could not send your message. Please try again.'));
    } finally {
      setLoading(false);
    }
  }

  const field =
    'w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-200';

  return (
    <main className="mx-auto max-w-xl px-6 py-12 pb-28">
      <h1 className="text-3xl font-bold">Message us</h1>
      <p className="mt-2 text-gray-500">Questions, feedback or a problem? Send us a note.</p>
      <form onSubmit={onSubmit} className="mt-8 space-y-4">
        <input name="name" required maxLength={80} placeholder="Your name" className={field} />
        <input name="email" type="email" required placeholder="Your email" className={field} />
        <input name="subject" required maxLength={120} placeholder="Subject" className={field} />
        <textarea name="message" required minLength={10} maxLength={2000} rows={5} placeholder="Your message" className={field} />
        {/* Spam trap: real users never see or fill this */}
        <input name="website" tabIndex={-1} autoComplete="off" className="hidden" />
        <button
          disabled={loading}
          className="w-full rounded-lg bg-violet-600 py-3 font-medium text-white transition hover:bg-violet-700 disabled:opacity-60"
        >
          {loading ? 'Sending…' : 'Send message'}
        </button>
      </form>
    </main>
  );
}
