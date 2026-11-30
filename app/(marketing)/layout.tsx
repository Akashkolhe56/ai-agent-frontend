import { LandingHeader } from '@/components/landing/landing-header';
import { SiteFooter } from '@/components/landing/site-footer';

/** The public pages: the landing page, and the legal pages. */
export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <LandingHeader />
      {children}
      <SiteFooter />
    </>
  );
}
