import Link from 'next/link';
import { ArrowUpRight, Bot, Building2, Mail } from 'lucide-react';
import { SUPPORT_EMAIL, supportMailto } from '@/lib/contact';

/** The footer shared by the landing page and the legal pages. */
export function SiteFooter() {
  return (
    <footer className="border-t bg-muted/20">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-[1.6fr_1fr_1fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2 font-semibold">
              <span className="bg-brand-gradient shadow-brand flex size-8 items-center justify-center rounded-lg text-white">
                <Bot className="size-4" />
              </span>
              AI Agent Platform
            </div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Supervised AI agents for customer support, billing operations, and document
              extraction.
            </p>
            <p className="mt-4 inline-flex items-center gap-1.5 rounded-full border bg-card px-2.5 py-1 text-[11px] text-muted-foreground">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              All systems operational
            </p>
          </div>

          <div>
            <p className="text-sm font-medium">Product</p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#product" className="transition-colors hover:text-foreground">
                  Overview
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="transition-colors hover:text-foreground">
                  How it works
                </a>
              </li>
              <li>
                <a href="#use-cases" className="transition-colors hover:text-foreground">
                  Use cases
                </a>
              </li>
              <li>
                <a href="#security" className="transition-colors hover:text-foreground">
                  Security
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-medium">Workspace</p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/dashboard" className="transition-colors hover:text-foreground">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/tickets" className="transition-colors hover:text-foreground">
                  Tickets
                </Link>
              </li>
              <li>
                <Link href="/workflows" className="transition-colors hover:text-foreground">
                  Workflows
                </Link>
              </li>
              <li>
                <Link href="/extractions" className="transition-colors hover:text-foreground">
                  Data extraction
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-medium">Account</p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/login" className="transition-colors hover:text-foreground">
                  Sign in
                </Link>
              </li>
              <li>
                <Link href="/register" className="transition-colors hover:text-foreground">
                  Create account
                </Link>
              </li>
              <li>
                <a href="#faq" className="transition-colors hover:text-foreground">
                  Common questions
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-medium">Legal</p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/terms" className="transition-colors hover:text-foreground">
                  Terms and conditions
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="transition-colors hover:text-foreground">
                  Privacy policy
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-foreground">
                  Contact us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-medium">Contact</p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                <a
                  href={supportMailto()}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
                >
                  <Mail className="size-3.5" />
                  Email us
                </a>
              </li>
              <li className="text-xs break-all text-muted-foreground/80">{SUPPORT_EMAIL}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t pt-6 text-xs text-muted-foreground">
          <span>© 2026 AI Agent Platform. Supervised automation.</span>
          <span className="flex items-center gap-1.5">
            <Building2 className="size-3.5" />
            For warehouse, logistics, and support teams
            <ArrowUpRight className="size-3.5" />
          </span>
        </div>
      </div>
    </footer>
  );
}
