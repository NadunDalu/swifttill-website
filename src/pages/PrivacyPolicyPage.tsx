import { LegalPageLayout, type LegalSectionItem } from '../components/LegalPageLayout';
import { SITE_LEGAL_CONFIG } from '../data/siteConfig';
import type { AppRoute } from '../utils/router';

interface PrivacyPolicyPageProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

const SECTIONS: LegalSectionItem[] = [
  { id: 'overview', title: '01. Overview & identity' },
  { id: 'current-scope', title: '02. Current website vs. app' },
  { id: 'information-collected', title: '03. Information we collect' },
  { id: 'google-oauth', title: '04. Google OAuth 2.0 data' },
  { id: 'how-we-use', title: '05. How we use data' },
  { id: 'storage-security', title: '06. Storage & security' },
  { id: 'data-sharing', title: '07. Sharing & providers' },
  { id: 'retention-deletion', title: '08. Retention & deletion' },
  { id: 'privacy-rights', title: '09. Your privacy rights' },
  { id: 'children', title: '10. Children’s privacy' },
  { id: 'updates-contact', title: '11. Updates & contact' },
];

export function PrivacyPolicyPage({ onNavigate }: PrivacyPolicyPageProps) {
  return (
    <LegalPageLayout
      kicker="Privacy policy"
      title="Privacy Policy"
      lead={`This policy explains how ${SITE_LEGAL_CONFIG.appName} collects, uses, protects, and deletes information on this website and when Google OAuth 2.0 sign-in is enabled.`}
      sections={SECTIONS}
      siblingRoute="/terms-of-service"
      siblingLabel="Terms of Service"
      siblingDescription="Read usage conditions, account responsibilities, limitations of liability, and legal contact information."
      onNavigate={onNavigate}
    >
      <section id="overview" className="scroll-mt-24">
        <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight text-ink mb-3">
          01. Overview and application identity
        </h2>
        <p>
          {SITE_LEGAL_CONFIG.appName} is a mobile point-of-sale (POS) application designed for
          independent cafes, bakeries, retail shops, and market stalls. This Privacy Policy applies
          to the public {SITE_LEGAL_CONFIG.appName} website at{' '}
          <span className="font-mono text-sm text-ink">{SITE_LEGAL_CONFIG.websiteUrl}</span> and,
          where enabled, related merchant onboarding and mobile app services operated by{' '}
          <span className="font-medium text-ink">{SITE_LEGAL_CONFIG.legalEntityName}</span>.
        </p>
        <p className="mt-3">
          By accessing this publicly available website or choosing to authenticate with Google
          OAuth 2.0 when offered by the service, you acknowledge the practices described in this
          policy.
        </p>
      </section>

      <section id="current-scope" className="scroll-mt-24 pt-8 border-t border-line">
        <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight text-ink mb-3">
          02. Current website functionality vs. connected app services
        </h2>
        <p>
          To accurately reflect what this application currently does:
        </p>
        <ul className="mt-3 list-disc pl-5 space-y-2">
          <li>
            <span className="font-medium text-ink">No live Google login on this site yet:</span>{' '}
            This public website does not require sign-in and does not currently initiate Google
            OAuth requests or store user accounts on a server.
          </li>
          <li>
            <span className="font-medium text-ink">Client-side interactive POS demo:</span> Orders,
            tips, offline queue simulations, and inventory counts inside the web demo run strictly
            in your browser memory and reset when you leave or refresh the page. No real payment
            card numbers are collected or processed.
          </li>
          <li>
            <span className="font-medium text-ink">Early access request form:</span> Submitting the
            early access form on the home page currently validates input and displays a confirmation
            reference directly inside your browser. It does not currently transmit your details to
            a backend database. When backend submission is connected in production, the submitted
            fields will be processed solely as described below.
          </li>
        </ul>
      </section>

      <section id="information-collected" className="scroll-mt-24 pt-8 border-t border-line">
        <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight text-ink mb-3">
          03. Information we collect
        </h2>
        <p>
          Depending on which parts of {SITE_LEGAL_CONFIG.appName} you use, the following categories
          of information may be collected:
        </p>
        <ul className="mt-3 list-disc pl-5 space-y-2">
          <li>
            <span className="font-medium text-ink">Early access and contact details:</span> Name,
            business name, work email address, counter/business type, and estimated handset count
            provided voluntarily through the request form or direct email.
          </li>
          <li>
            <span className="font-medium text-ink">Google account data (when enabled):</span> Basic
            identity details returned by Google OAuth 2.0 only after you explicitly click to sign in
            and grant consent (detailed in Section 04).
          </li>
          <li>
            <span className="font-medium text-ink">Merchant operational records (mobile app):</span>{' '}
            When you create a live merchant account, catalog items, transaction totals, tax rates,
            and shift summaries you choose to store in the service. Full payment card numbers are
            handled by a certified payment processor ({SITE_LEGAL_CONFIG.paymentProcessor}) rather
            than stored directly by us.
          </li>
          <li>
            <span className="font-medium text-ink">Standard hosting logs:</span> Web servers and
            content delivery networks automatically receive technical metadata such as IP address,
            browser type, referring URL, and timestamp to deliver pages reliably and mitigate abuse.
          </li>
          <li>
            <span className="font-medium text-ink">No advertising trackers:</span> This website does
            not run third-party ad networks, behavioral tracking pixels, or cross-site marketing
            cookies.
          </li>
        </ul>
      </section>

      <section id="google-oauth" className="scroll-mt-24 pt-8 border-t border-line">
        <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight text-ink mb-3">
          04. How Google OAuth 2.0 authentication works
        </h2>
        <p>
          When Google Sign-In is enabled on {SITE_LEGAL_CONFIG.appName}, authentication is handled
          exclusively through Google’s official OAuth 2.0 authorization flow. You sign in directly
          with Google, review the requested permissions on Google’s consent screen, and decide
          whether to proceed. {SITE_LEGAL_CONFIG.appName} never sees or stores your Google account
          password.
        </p>

        <div className="mt-5 overflow-x-auto rounded-lg border border-line bg-surface">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-line bg-subtle/60">
                <th className="py-3 px-4 font-semibold text-ink">OAuth scope</th>
                <th className="py-3 px-4 font-semibold text-ink">Data accessed</th>
                <th className="py-3 px-4 font-semibold text-ink">Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              <tr>
                <td className="py-3 px-4 font-mono text-xs text-ink align-top">openid</td>
                <td className="py-3 px-4 text-ink-muted align-top">Unique Google account identifier</td>
                <td className="py-3 px-4 text-ink-muted align-top">
                  Create and authenticate your merchant session reliably.
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-mono text-xs text-ink align-top">email</td>
                <td className="py-3 px-4 text-ink-muted align-top">
                  Primary email address and verification status
                </td>
                <td className="py-3 px-4 text-ink-muted align-top">
                  Identify your account and send essential account or onboarding notices.
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-mono text-xs text-ink align-top">profile</td>
                <td className="py-3 px-4 text-ink-muted align-top">Display name and profile picture URL</td>
                <td className="py-3 px-4 text-ink-muted align-top">
                  Display your name inside your account profile and staff menu.
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-mono text-xs text-ink align-top">
                  [Additional Scopes]
                </td>
                <td className="py-3 px-4 text-ink-muted align-top">
                  None requested by this website today
                </td>
                <td className="py-3 px-4 text-ink-muted align-top">
                  Update this table before requesting any additional Google API scopes.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="font-display text-lg font-semibold text-ink mt-6 mb-2">
          Limited use commitment
        </h3>
        <p>
          {SITE_LEGAL_CONFIG.appName}’s use and transfer of information received from Google APIs to
          any other app will adhere to the{' '}
          <a
            href="https://developers.google.com/terms/api-services-user-data-policy"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline underline-offset-4 hover:text-accent-hover"
          >
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements. Specifically, Google user data is:
        </p>
        <ul className="mt-2.5 list-disc pl-5 space-y-1.5">
          <li>Used solely to provide or improve user-facing features requested by you.</li>
          <li>Never sold to data brokers, advertisers, or third parties.</li>
          <li>Never used to serve targeted advertisements or evaluate creditworthiness.</li>
          <li>
            Never used to train generalized artificial intelligence or machine learning models.
          </li>
          <li>
            Accessed by personnel only with your explicit consent, for security investigations, or
            to comply with applicable law.
          </li>
        </ul>

        <p className="mt-4">
          You may revoke {SITE_LEGAL_CONFIG.appName}’s access to your Google account at any time in
          your Google Account permissions dashboard at{' '}
          <a
            href="https://myaccount.google.com/permissions"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline underline-offset-4 hover:text-accent-hover"
          >
            myaccount.google.com/permissions
          </a>
          .
        </p>
      </section>

      <section id="how-we-use" className="scroll-mt-24 pt-8 border-t border-line">
        <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight text-ink mb-3">
          05. How we use collected information
        </h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>Operate, maintain, and deliver requested {SITE_LEGAL_CONFIG.appName} features.</li>
          <li>Respond to early access inquiries, support requests, and onboarding questions.</li>
          <li>Authenticate users securely and prevent unauthorized access or fraudulent activity.</li>
          <li>Send service-related communications such as security alerts or policy updates.</li>
          <li>Comply with legal, accounting, and regulatory obligations.</li>
        </ul>
      </section>

      <section id="storage-security" className="scroll-mt-24 pt-8 border-t border-line">
        <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight text-ink mb-3">
          06. Data storage, processing, and protection
        </h2>
        <p>
          All traffic to {SITE_LEGAL_CONFIG.appName} in production is encrypted in transit using
          HTTPS/TLS. When backend storage is enabled, account records are hosted with{' '}
          <span className="font-medium text-ink">{SITE_LEGAL_CONFIG.hostingProvider}</span> and
          protected with industry-standard access controls, encryption at rest, and least-privilege
          administrative access.
        </p>
        <p className="mt-3">
          No method of electronic transmission or storage is 100% immune to risk. If we become aware
          of a security incident affecting your personal information, we will notify affected users
          and relevant authorities as required by applicable law.
        </p>
      </section>

      <section id="data-sharing" className="scroll-mt-24 pt-8 border-t border-line">
        <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight text-ink mb-3">
          07. Data sharing and third-party processors
        </h2>
        <p>
          We do not sell or rent your personal information. Information may be shared only in the
          following limited circumstances:
        </p>
        <ul className="mt-3 list-disc pl-5 space-y-2">
          <li>
            <span className="font-medium text-ink">Infrastructure providers:</span> Cloud hosting,
            logging, and transactional email delivery providers bound by confidentiality and data
            protection obligations ({SITE_LEGAL_CONFIG.hostingProvider}).
          </li>
          <li>
            <span className="font-medium text-ink">Authentication provider:</span> Google LLC, when
            you choose to sign in via Google OAuth 2.0.
          </li>
          <li>
            <span className="font-medium text-ink">Payment processing (live app only):</span>{' '}
            {SITE_LEGAL_CONFIG.paymentProcessor}, strictly to process card or wallet transactions
            you authorize.
          </li>
          <li>
            <span className="font-medium text-ink">Legal requirements:</span> When required by valid
            legal process, court order, or to protect the rights, safety, and security of users and
            the public.
          </li>
        </ul>
      </section>

      <section id="retention-deletion" className="scroll-mt-24 pt-8 border-t border-line">
        <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight text-ink mb-3">
          08. Data retention and deletion
        </h2>
        <div className="overflow-x-auto rounded-lg border border-line bg-surface">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-line bg-subtle/60">
                <th className="py-3 px-4 font-semibold text-ink">Data category</th>
                <th className="py-3 px-4 font-semibold text-ink">Retention period</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              <tr>
                <td className="py-3 px-4 text-ink">Interactive web demo entries</td>
                <td className="py-3 px-4 text-ink-muted">
                  In-browser memory only; cleared on page refresh or tab close.
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-ink">Early access inquiries (when enabled)</td>
                <td className="py-3 px-4 text-ink-muted">
                  Retained only while onboarding is active or until you ask us to delete them.
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-ink">Account & Google OAuth profile data</td>
                <td className="py-3 px-4 text-ink-muted">
                  Retained while your account remains open; deleted upon account closure or request,
                  except where legal retention applies.
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-ink">Security and hosting server logs</td>
                <td className="py-3 px-4 text-ink-muted">
                  Automatically rotated per hosting provider policy ([Log Retention Window]).
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="font-display text-lg font-semibold text-ink mt-6 mb-2">
          How to request data deletion
        </h3>
        <p>
          To delete your account or any personal data held by {SITE_LEGAL_CONFIG.appName}:
        </p>
        <ol className="mt-2.5 list-decimal pl-5 space-y-1.5">
          <li>
            Send an email to{' '}
            <span className="font-mono text-sm text-ink">{SITE_LEGAL_CONFIG.privacyEmail}</span>{' '}
            with the subject line <span className="font-medium text-ink">Data Deletion Request</span>{' '}
            and the email address linked to your account or inquiry.
          </li>
          <li>
            If you connected Google OAuth, also revoke access at{' '}
            <a
              href="https://myaccount.google.com/permissions"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline underline-offset-4 hover:text-accent-hover"
            >
              myaccount.google.com/permissions
            </a>
            .
          </li>
          <li>
            We will verify ownership of the request and complete deletion within{' '}
            {SITE_LEGAL_CONFIG.deletionTurnaround}, confirming once removed (subject to mandatory
            tax or legal record-keeping exceptions).
          </li>
        </ol>
      </section>

      <section id="privacy-rights" className="scroll-mt-24 pt-8 border-t border-line">
        <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight text-ink mb-3">
          09. Your privacy rights
        </h2>
        <p>
          Depending on your location (including applicable protections under laws such as GDPR, UK
          GDPR, CCPA/CPRA, or equivalent local privacy frameworks), you may have the right to:
        </p>
        <ul className="mt-3 list-disc pl-5 space-y-1.5">
          <li>Request access to and a copy of the personal data we hold about you.</li>
          <li>Correct inaccurate or incomplete personal information.</li>
          <li>Request deletion of your personal data.</li>
          <li>Object to or restrict certain processing activities.</li>
          <li>Withdraw consent at any time without affecting prior lawful processing.</li>
          <li>Lodge a complaint with your local data protection authority.</li>
        </ul>
      </section>

      <section id="children" className="scroll-mt-24 pt-8 border-t border-line">
        <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight text-ink mb-3">
          10. Children’s privacy
        </h2>
        <p>
          {SITE_LEGAL_CONFIG.appName} is intended for business operators and is not directed to
          children under 13 (or the higher minimum age required in your jurisdiction). We do not
          knowingly collect personal information from children. If you believe a child has submitted
          information to us, please contact{' '}
          <span className="font-mono text-sm text-ink">{SITE_LEGAL_CONFIG.privacyEmail}</span> so we
          can promptly remove it.
        </p>
      </section>

      <section id="updates-contact" className="scroll-mt-24 pt-8 border-t border-line">
        <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight text-ink mb-3">
          11. Policy updates and privacy contact
        </h2>
        <p>
          We may update this Privacy Policy periodically to reflect product changes, legal
          requirements, or updates to our Google OAuth integration. Any revisions will be posted at{' '}
          <span className="font-mono text-sm text-ink">
            {SITE_LEGAL_CONFIG.websiteUrl}/privacy-policy
          </span>{' '}
          with an updated date at the top of the page.
        </p>

        <div className="mt-5 rounded-xl border border-line bg-surface p-6 space-y-2 text-sm">
          <p className="font-semibold text-ink">Privacy inquiries & deletion requests</p>
          <p className="text-ink-muted">
            Operator: <span className="text-ink">{SITE_LEGAL_CONFIG.legalEntityName}</span>
          </p>
          <p className="text-ink-muted">
            Privacy email:{' '}
            <span className="font-mono text-xs text-ink">{SITE_LEGAL_CONFIG.privacyEmail}</span>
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
