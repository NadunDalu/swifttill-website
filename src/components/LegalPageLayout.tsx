import type { ReactNode } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SITE_LEGAL_CONFIG } from '../data/siteConfig';
import type { AppRoute } from '../utils/router';

export interface LegalSectionItem {
  id: string;
  title: string;
}

interface LegalPageLayoutProps {
  kicker: string;
  title: string;
  lead: string;
  sections: LegalSectionItem[];
  siblingRoute: AppRoute;
  siblingLabel: string;
  siblingDescription: string;
  onNavigate: (route: AppRoute, hash?: string) => void;
  children: ReactNode;
}

export function LegalPageLayout({
  kicker,
  title,
  lead,
  sections,
  siblingRoute,
  siblingLabel,
  siblingDescription,
  onNavigate,
  children,
}: LegalPageLayoutProps) {
  return (
    <div className="bg-canvas min-h-[calc(100vh-4rem)]">
      {/* Document Header */}
      <section className="pt-10 pb-12 md:pt-14 md:pb-16 border-b border-line bg-surface">
        <div className="max-w-[1200px] mx-auto px-6">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted hover:text-accent transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to {SITE_LEGAL_CONFIG.appName} home
          </a>

          <div className="mt-8 max-w-3xl">
            <p className="text-xs font-medium tracking-wide text-ink-soft mb-3">{kicker}</p>
            <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] font-bold tracking-[-0.03em] text-ink text-balance">
              {title}
            </h1>
            <p className="mt-4 text-base md:text-lg leading-[1.6] text-ink-muted max-w-[62ch]">
              {lead}
            </p>
            <p className="mt-6 text-xs text-ink-soft">
              Effective date: {SITE_LEGAL_CONFIG.effectiveDate} · Last updated:{' '}
              {SITE_LEGAL_CONFIG.lastUpdatedDate} · Operator: {SITE_LEGAL_CONFIG.legalEntityName}
            </p>
          </div>

          <div className="mt-8 rounded-lg border border-line bg-canvas px-4 py-3.5 max-w-3xl">
            <p className="text-xs leading-relaxed text-ink-muted">
              <span className="font-semibold text-ink">Verification note:</span> Bracketed fields
              such as <span className="font-mono text-[11px]">{SITE_LEGAL_CONFIG.legalEntityName}</span>{' '}
              and <span className="font-mono text-[11px]">{SITE_LEGAL_CONFIG.websiteUrl}</span> are
              placeholders to be completed in{' '}
              <span className="font-mono text-[11px]">src/data/siteConfig.ts</span> with your
              registered business details before final Google OAuth verification.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-12 md:py-16">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Table of Contents */}
            <aside className="lg:col-span-3 lg:sticky lg:top-24">
              <nav aria-label="On this page" className="pb-6 border-b border-line lg:border-b-0 lg:pb-0">
                <p className="text-xs font-semibold text-ink mb-3">Contents</p>
                <ul className="space-y-2">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          const el = document.getElementById(section.id);
                          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }}
                        className="text-sm text-ink-muted hover:text-accent transition-colors leading-snug block py-0.5"
                      >
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            {/* Legal Prose Column */}
            <article className="lg:col-span-9 max-w-[72ch] space-y-10 text-[15px] md:text-base leading-[1.7] text-ink-muted">
              {children}

              {/* Sibling Legal Page Card */}
              <div className="pt-8 border-t border-line">
                <a
                  href={siblingRoute}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(siblingRoute);
                  }}
                  className="group flex items-center justify-between gap-6 rounded-xl border border-line bg-surface p-6 hover:border-line-strong transition-colors"
                >
                  <div>
                    <p className="text-xs font-medium text-ink-soft mb-1">Related document</p>
                    <p className="font-display text-lg font-bold text-ink group-hover:text-accent transition-colors">
                      {siblingLabel}
                    </p>
                    <p className="mt-1 text-sm text-ink-muted">{siblingDescription}</p>
                  </div>
                  <ArrowRight
                    className="w-5 h-5 text-ink-soft group-hover:text-accent shrink-0 transition-colors"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
