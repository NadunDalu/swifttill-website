import type { MouseEvent } from 'react';
import { SITE_LEGAL_CONFIG } from '../data/siteConfig';
import type { AppRoute } from '../utils/router';

interface FooterProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute, hash?: string) => void;
}

export function Footer({ currentRoute, onNavigate }: FooterProps) {
  const handleNav = (event: MouseEvent<HTMLAnchorElement>, route: AppRoute, hash?: string) => {
    event.preventDefault();
    onNavigate(route, hash);
  };

  return (
    <footer className="border-t border-line bg-canvas">
      <div className="max-w-[1200px] mx-auto px-6 py-10 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <a
              href="/"
              onClick={(event) => handleNav(event, '/', '#top')}
              className="font-display text-lg font-bold tracking-tight text-ink whitespace-nowrap"
            >
              {SITE_LEGAL_CONFIG.appName}
            </a>
            <p className="mt-1 text-xs text-ink-soft">
              Mobile point of sale for independent counters · Contact:{' '}
              <a
                href={`mailto:${SITE_LEGAL_CONFIG.generalEmail}`}
                className="hover:text-ink underline-offset-2 hover:underline"
              >
                {SITE_LEGAL_CONFIG.generalEmail}
              </a>
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-ink-muted"
          >
            <a
              href="/#demo"
              onClick={(event) => handleNav(event, '/', '#demo')}
              className="hover:text-ink transition-colors whitespace-nowrap"
            >
              Demo
            </a>
            <a
              href="/#features"
              onClick={(event) => handleNav(event, '/', '#features')}
              className="hover:text-ink transition-colors whitespace-nowrap"
            >
              Features
            </a>
            <a
              href="/#stories"
              onClick={(event) => handleNav(event, '/', '#stories')}
              className="hover:text-ink transition-colors whitespace-nowrap"
            >
              Stories
            </a>
            <a
              href="/#pricing"
              onClick={(event) => handleNav(event, '/', '#pricing')}
              className="hover:text-ink transition-colors whitespace-nowrap"
            >
              Pricing
            </a>
          </nav>
        </div>

        <div className="pt-6 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-ink-soft">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href="/"
              onClick={(event) => handleNav(event, '/', '#top')}
              aria-current={currentRoute === '/' ? 'page' : undefined}
              className={`hover:text-ink underline-offset-4 hover:underline transition-colors whitespace-nowrap ${
                currentRoute === '/' ? 'text-ink font-medium' : ''
              }`}
            >
              Home
            </a>
            <a
              href="/privacy-policy"
              onClick={(event) => handleNav(event, '/privacy-policy')}
              aria-current={currentRoute === '/privacy-policy' ? 'page' : undefined}
              className={`hover:text-ink underline-offset-4 hover:underline transition-colors whitespace-nowrap ${
                currentRoute === '/privacy-policy' ? 'text-accent font-medium' : ''
              }`}
            >
              Privacy Policy
            </a>
            <a
              href="/terms-of-service"
              onClick={(event) => handleNav(event, '/terms-of-service')}
              aria-current={currentRoute === '/terms-of-service' ? 'page' : undefined}
              className={`hover:text-ink underline-offset-4 hover:underline transition-colors whitespace-nowrap ${
                currentRoute === '/terms-of-service' ? 'text-accent font-medium' : ''
              }`}
            >
              Terms of Service
            </a>
          </div>

          <p className="whitespace-nowrap">
            © 2026 {SITE_LEGAL_CONFIG.appName} · {SITE_LEGAL_CONFIG.legalEntityName}
          </p>
        </div>
      </div>
    </footer>
  );
}
