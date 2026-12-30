import { LegalPageLayout, type LegalSectionItem } from '../components/LegalPageLayout';
import { SITE_LEGAL_CONFIG } from '../data/siteConfig';
import type { AppRoute } from '../utils/router';

interface TermsOfServicePageProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

const SECTIONS: LegalSectionItem[] = [
  { id: 'acceptance', title: '01. Acceptance of terms' },
  { id: 'service-description', title: '02. Description of service' },
  { id: 'accounts-oauth', title: '03. Accounts & Google Sign-In' },
  { id: 'acceptable-use', title: '04. Acceptable use' },
  { id: 'pricing-payments', title: '05. Pricing & payments' },
  { id: 'intellectual-property', title: '06. Intellectual property' },
  { id: 'third-party-services', title: '07. Third-party services' },
  { id: 'availability', title: '08. Availability & changes' },
  { id: 'liability', title: '09. Disclaimers & liability' },
  { id: 'termination', title: '10. Indemnity & termination' },
  { id: 'governing-law', title: '11. Governing law' },
  { id: 'contact', title: '12. Changes & legal contact' },
];

export function TermsOfServicePage({ onNavigate }: TermsOfServicePageProps) {
  return (
    <LegalPageLayout
      kicker="Terms of service"
      title="Terms of Service"
      lead={`These Terms of Service govern your access to and use of the ${SITE_LEGAL_CONFIG.appName} website, interactive demo, and associated mobile point-of-sale services.`}
      sections={SECTIONS}
      siblingRoute="/privacy-policy"
      siblingLabel="Privacy Policy"
      siblingDescription="Learn how we handle personal information, Google OAuth 2.0 data, security, retention, and deletion requests."
      onNavigate={onNavigate}
    >
      <section id="acceptance" className="scroll-mt-24">
        <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight text-ink mb-3">
          01. Acceptance of terms
        </h2>
        <p>
          By visiting{' '}
          <span className="font-mono text-sm text-ink">{SITE_LEGAL_CONFIG.websiteUrl}</span> or
          using any {SITE_LEGAL_CONFIG.appName} product or service, you agree to be bound by these
          Terms of Service and our{' '}
          <a
            href="/privacy-policy"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/privacy-policy');
            }}
            className="text-accent underline underline-offset-4 hover:text-accent-hover"
          >
            Privacy Policy
          </a>
          . These terms form an agreement between you (or the business entity you represent) and{' '}
          <span className="font-medium text-ink">{SITE_LEGAL_CONFIG.legalEntityName}</span>. If you
          do not agree, please discontinue use of the site and service.
        </p>
      </section>

      <section id="service-description" className="scroll-mt-24 pt-8 border-t border-line">
        <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight text-ink mb-3">
          02. Description of the service
        </h2>
        <p>
          {SITE_LEGAL_CONFIG.appName} introduces and provides mobile point-of-sale software tools
          for independent merchants, including product catalogs, contactless payment workflows,
          offline order queuing, and shift summaries.
        </p>
        <p className="mt-3">
          <span className="font-medium text-ink">Demo disclaimer:</span> The interactive checkout
          preview on the home page is a simulated browser demonstration only. It does not process
          real payments, transmit cardholder information, issue legally binding tax receipts, or
          reserve inventory.
        </p>
      </section>

      <section id="accounts-oauth" className="scroll-mt-24 pt-8 border-t border-line">
        <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight text-ink mb-3">
          03. Account access and Google Sign-In
        </h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            You must be at least {SITE_LEGAL_CONFIG.minimumAge} years old and legally able to form a
            binding contract to register a merchant account.
          </li>
          <li>
            Where account authentication is offered via Google OAuth 2.0, you are responsible for
            maintaining the security of your Google account and any devices authorized to access{' '}
            {SITE_LEGAL_CONFIG.appName}.
          </li>
          <li>
            You are responsible for all activity carried out under your account, including actions
            taken by staff members using assigned handsets or PINs.
          </li>
          <li>
            Notify us promptly at{' '}
            <span className="font-mono text-sm text-ink">{SITE_LEGAL_CONFIG.legalEmail}</span> if
            you suspect unauthorized access or misuse.
          </li>
        </ul>
      </section>

      <section id="acceptable-use" className="scroll-mt-24 pt-8 border-t border-line">
        <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight text-ink mb-3">
          04. Acceptable use
        </h2>
        <p>You agree not to use {SITE_LEGAL_CONFIG.appName} to:</p>
        <ul className="mt-3 list-disc pl-5 space-y-2">
          <li>Violate any applicable local, national, or international law or regulation.</li>
          <li>Process prohibited, counterfeit, fraudulent, or deceptive transactions.</li>
          <li>
            Attempt to bypass authentication, probe vulnerabilities, scrape non-public content, or
            interfere with service infrastructure.
          </li>
          <li>
            Reverse engineer, decompile, or copy proprietary portions of the software except where
            expressly permitted by law.
          </li>
          <li>
            Misrepresent your identity, business name, or authorization to use a Google account or
            payment instrument.
          </li>
        </ul>
      </section>

      <section id="pricing-payments" className="scroll-mt-24 pt-8 border-t border-line">
        <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight text-ink mb-3">
          05. Pricing, early access, and payment processing
        </h2>
        <p>
          Plan pricing and transaction rates displayed on the home page are informational previews
          and may be confirmed or updated in writing during onboarding. Requesting early access on
          this site does not create a paid subscription or collect payment card details.
        </p>
        <p className="mt-3">
          When live payment acceptance is enabled, card and wallet transactions are processed under
          separate terms with {SITE_LEGAL_CONFIG.paymentProcessor}. Merchants remain solely
          responsible for setting accurate prices, calculating applicable sales taxes, issuing
          customer receipts, and fulfilling refunds or chargebacks.
        </p>
      </section>

      <section id="intellectual-property" className="scroll-mt-24 pt-8 border-t border-line">
        <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight text-ink mb-3">
          06. Intellectual property
        </h2>
        <p>
          The {SITE_LEGAL_CONFIG.appName} name, interface design, text, graphics, and underlying
          software are owned by {SITE_LEGAL_CONFIG.legalEntityName} or its licensors and protected
          by applicable intellectual property laws. You retain full ownership of your own business
          names, product catalogs, pricing, and transaction records entered into the service.
        </p>
      </section>

      <section id="third-party-services" className="scroll-mt-24 pt-8 border-t border-line">
        <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight text-ink mb-3">
          07. Third-party services and links
        </h2>
        <p>
          {SITE_LEGAL_CONFIG.appName} may integrate with or link to third-party services such as
          Google OAuth 2.0, cloud hosting providers, or payment processors. Those services are
          operated independently and governed by their own terms and privacy policies. We are not
          responsible for outages, policy changes, or actions taken by third-party providers.
        </p>
      </section>

      <section id="availability" className="scroll-mt-24 pt-8 border-t border-line">
        <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight text-ink mb-3">
          08. Service availability and modifications
        </h2>
        <p>
          We strive to keep {SITE_LEGAL_CONFIG.appName} accessible and dependable, but we do not
          guarantee uninterrupted or error-free availability. Features may be updated, paused, or
          discontinued for maintenance, security improvements, or product evolution. Any formal
          uptime commitment would only apply if agreed in a separate written service level agreement
          ([SLA Terms Placeholder]).
        </p>
      </section>

      <section id="liability" className="scroll-mt-24 pt-8 border-t border-line">
        <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight text-ink mb-3">
          09. Disclaimers and limitation of liability
        </h2>
        <p>
          To the fullest extent permitted by applicable law, this website and any beta or early
          access services are provided “as is” and “as available,” without warranties of any kind,
          express or implied, including merchantability, fitness for a particular purpose, or
          non-infringement.
        </p>
        <p className="mt-3">
          To the fullest extent permitted by law, {SITE_LEGAL_CONFIG.legalEntityName} will not be
          liable for indirect, incidental, special, consequential, or punitive damages, or for loss
          of profits, revenue, data, or goodwill arising out of your use of the site or service.
          Where a liability limit applies, aggregate liability will not exceed{' '}
          {SITE_LEGAL_CONFIG.liabilityCap}.
        </p>
      </section>

      <section id="termination" className="scroll-mt-24 pt-8 border-t border-line">
        <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight text-ink mb-3">
          10. Indemnification and termination
        </h2>
        <p>
          You agree to defend and indemnify {SITE_LEGAL_CONFIG.legalEntityName} against third-party
          claims arising from your unlawful use of the service, violation of these terms, or
          infringement of another party’s rights.
        </p>
        <p className="mt-3">
          You may stop using {SITE_LEGAL_CONFIG.appName} or request closure of your account at any
          time by contacting{' '}
          <span className="font-mono text-sm text-ink">{SITE_LEGAL_CONFIG.privacyEmail}</span>. We
          may suspend or terminate access if you materially breach these terms, create a security
          risk, or as required by law.
        </p>
      </section>

      <section id="governing-law" className="scroll-mt-24 pt-8 border-t border-line">
        <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight text-ink mb-3">
          11. Governing law and dispute resolution
        </h2>
        <p>
          These Terms of Service are governed by the laws of{' '}
          <span className="font-medium text-ink">{SITE_LEGAL_CONFIG.governingJurisdiction}</span>,
          without regard to conflict-of-laws principles. Any dispute not resolved informally will be
          submitted to {SITE_LEGAL_CONFIG.disputeVenue}, except where mandatory consumer or local
          laws require otherwise.
        </p>
      </section>

      <section id="contact" className="scroll-mt-24 pt-8 border-t border-line">
        <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight text-ink mb-3">
          12. Changes to terms and legal contact
        </h2>
        <p>
          We may revise these Terms of Service from time to time. The latest version will always be
          available at{' '}
          <span className="font-mono text-sm text-ink">
            {SITE_LEGAL_CONFIG.websiteUrl}/terms-of-service
          </span>
          . Continued use after changes take effect constitutes acceptance of the revised terms.
        </p>

        <div className="mt-5 rounded-xl border border-line bg-surface p-6 space-y-2 text-sm">
          <p className="font-semibold text-ink">Legal inquiries</p>
          <p className="text-ink-muted">
            Operator: <span className="text-ink">{SITE_LEGAL_CONFIG.legalEntityName}</span>
          </p>
          <p className="text-ink-muted">
            Legal email:{' '}
            <span className="font-mono text-xs text-ink">{SITE_LEGAL_CONFIG.legalEmail}</span>
          </p>
          <p className="text-ink-muted">
            General contact:{' '}
            <a
              href={`mailto:${SITE_LEGAL_CONFIG.generalEmail}`}
              className="font-mono text-xs text-accent hover:underline"
            >
              {SITE_LEGAL_CONFIG.generalEmail}
            </a>
          </p>
          <p className="text-ink-muted">
            Mailing address: <span className="text-ink">{SITE_LEGAL_CONFIG.businessAddress}</span>
          </p>
        </div>
      </section>
    </LegalPageLayout>
  );
}
