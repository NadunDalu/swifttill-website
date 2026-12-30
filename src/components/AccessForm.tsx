import { useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import type { PricingTier } from '../data/catalog';
import type { AppRoute } from '../utils/router';

interface AccessFormProps {
  selectedPlan: PricingTier['id'];
  billingCycle: 'monthly' | 'annual';
  onChangePlan: (plan: PricingTier['id']) => void;
  onNavigate: (route: AppRoute, hash?: string) => void;
}

interface FormValues {
  fullName: string;
  businessName: string;
  email: string;
  businessType: string;
  devices: string;
}

interface FormErrors {
  fullName?: string;
  businessName?: string;
  email?: string;
}

const BUSINESS_TYPES = [
  'Coffee shop or cafe',
  'Bakery or food counter',
  'Retail or boutique',
  'Market stall or pop-up',
  'Salon or local service',
];

const DEVICE_COUNTS = ['1 phone', '2–3 phones', '4–8 phones', '9+ phones'];

export function AccessForm({
  selectedPlan,
  billingCycle,
  onChangePlan,
  onNavigate,
}: AccessFormProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    businessName: '',
    email: '',
    businessType: BUSINESS_TYPES[0],
    devices: DEVICE_COUNTS[1],
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.fullName.trim()) {
      next.fullName = 'Please enter your name.';
    }
    if (!values.businessName.trim()) {
      next.businessName = 'Please enter your shop or business name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim()) {
      next.email = 'Please enter a work email address.';
    } else if (!emailPattern.test(values.email.trim())) {
      next.email = 'Enter a valid email address (for example, sam@yourshop.com).';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    const referenceCode = `REQ-${Math.floor(2100 + Math.random() * 7800)}`;
    setSubmittedRef(referenceCode);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setValues({
      fullName: '',
      businessName: '',
      email: '',
      businessType: BUSINESS_TYPES[0],
      devices: DEVICE_COUNTS[1],
    });
    setErrors({});
  };

  return (
    <section id="access" className="py-16 md:py-24 bg-surface">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-ink-soft mb-2">
              Early access
            </p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.12] font-bold tracking-[-0.025em] text-ink text-balance">
              Get SwiftTill set up for your counter.
            </h2>
            <p className="mt-4 text-base text-ink-muted leading-relaxed">
              Tell us a little about your shop and we will send your iOS TestFlight and Android install link along with a quick-import catalog template.
            </p>

            <div className="mt-8 pt-6 border-t border-line space-y-3 text-sm text-ink-muted">
              <p className="flex items-baseline justify-between gap-4">
                <span>Response time</span>
                <span className="font-mono text-xs text-ink tabular-nums">Within 1 business day</span>
              </p>
              <p className="flex items-baseline justify-between gap-4">
                <span>Hardware compatibility</span>
                <span className="font-mono text-xs text-ink">iPhone XS+ · Android 11+ NFC</span>
              </p>
              <p className="flex items-baseline justify-between gap-4">
                <span>Direct email</span>
                <a href="mailto:hello@swifttill.app" className="font-mono text-xs text-accent hover:underline">
                  hello@swifttill.app
                </a>
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-line bg-canvas p-6 md:p-8">
              {submittedRef ? (
                <div className="py-6">
                  <span className="w-10 h-10 rounded-full bg-accent-soft text-accent inline-flex items-center justify-center mb-4">
                    <Check className="w-5 h-5 stroke-[2.25]" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-2xl font-bold text-ink">
                    Invite request received
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted leading-relaxed max-w-lg">
                    Thanks, {values.fullName}. We reserved onboarding for{' '}
                    <span className="font-medium text-ink">{values.businessName}</span> on the{' '}
                    <span className="font-medium text-ink">
                      {selectedPlan === 'pro' ? 'Pro' : 'Starter'} ({billingCycle})
                    </span>{' '}
                    plan and will send the download link to{' '}
                    <span className="font-mono text-xs text-ink">{values.email}</span>.
                  </p>
                  <p className="mt-4 font-mono text-xs text-ink-soft tabular-nums">
                    Reference {submittedRef} · {values.businessType} · {values.devices}
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 inline-flex items-center justify-center h-10 px-4 text-sm font-medium text-ink bg-surface border border-line-strong hover:bg-subtle rounded-lg transition-colors"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <span className="block text-xs font-medium text-ink-muted mb-2">
                      Selected plan
                    </span>
                    <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-subtle border border-line">
                      <button
                        type="button"
                        onClick={() => onChangePlan('starter')}
                        className={`h-9 px-4 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                          selectedPlan === 'starter'
                            ? 'bg-surface text-ink border border-line'
                            : 'text-ink-muted hover:text-ink border border-transparent'
                        }`}
                      >
                        Starter ($0/mo)
                      </button>
                      <button
                        type="button"
                        onClick={() => onChangePlan('pro')}
                        className={`h-9 px-4 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                          selectedPlan === 'pro'
                            ? 'bg-surface text-ink border border-line'
                            : 'text-ink-muted hover:text-ink border border-transparent'
                        }`}
                      >
                        Pro ({billingCycle === 'annual' ? '$23/mo' : '$29/mo'})
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="full-name" className="block text-xs font-medium text-ink mb-1.5">
                        Your name
                      </label>
                      <input
                        id="full-name"
                        type="text"
                        value={values.fullName}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, fullName: e.target.value }));
                          if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }}
                        placeholder="Sam Patel"
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'full-name-error' : undefined}
                        className={`w-full h-11 px-3.5 text-sm bg-surface rounded-lg border text-ink placeholder:text-ink-soft/70 transition-colors ${
                          errors.fullName ? 'border-red-600' : 'border-line-strong focus:border-accent'
                        }`}
                      />
                      {errors.fullName && (
                        <p id="full-name-error" className="mt-1.5 text-xs text-red-700">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="business-name" className="block text-xs font-medium text-ink mb-1.5">
                        Business name
                      </label>
                      <input
                        id="business-name"
                        type="text"
                        value={values.businessName}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, businessName: e.target.value }));
                          if (errors.businessName) {
                            setErrors((prev) => ({ ...prev, businessName: undefined }));
                          }
                        }}
                        placeholder="Juniper Coffee Co."
                        aria-invalid={Boolean(errors.businessName)}
                        aria-describedby={errors.businessName ? 'business-name-error' : undefined}
                        className={`w-full h-11 px-3.5 text-sm bg-surface rounded-lg border text-ink placeholder:text-ink-soft/70 transition-colors ${
                          errors.businessName ? 'border-red-600' : 'border-line-strong focus:border-accent'
                        }`}
                      />
                      {errors.businessName && (
                        <p id="business-name-error" className="mt-1.5 text-xs text-red-700">
                          {errors.businessName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="work-email" className="block text-xs font-medium text-ink mb-1.5">
                      Work email
                    </label>
                    <input
                      id="work-email"
                      type="email"
                      value={values.email}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="sam@junipercoffee.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'work-email-error' : undefined}
                      className={`w-full h-11 px-3.5 text-sm bg-surface rounded-lg border text-ink placeholder:text-ink-soft/70 transition-colors ${
                        errors.email ? 'border-red-600' : 'border-line-strong focus:border-accent'
                      }`}
                    />
                    {errors.email && (
                      <p id="work-email-error" className="mt-1.5 text-xs text-red-700">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="business-type" className="block text-xs font-medium text-ink mb-1.5">
                        Counter type
                      </label>
                      <select
                        id="business-type"
                        value={values.businessType}
                        onChange={(e) => setValues((prev) => ({ ...prev, businessType: e.target.value }))}
                        className="w-full h-11 px-3.5 text-sm bg-surface rounded-lg border border-line-strong text-ink focus:border-accent"
                      >
                        {BUSINESS_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="device-count" className="block text-xs font-medium text-ink mb-1.5">
                        Estimated handsets
                      </label>
                      <select
                        id="device-count"
                        value={values.devices}
                        onChange={(e) => setValues((prev) => ({ ...prev, devices: e.target.value }))}
                        className="w-full h-11 px-3.5 text-sm bg-surface rounded-lg border border-line-strong text-ink focus:border-accent"
                      >
                        {DEVICE_COUNTS.map((count) => (
                          <option key={count} value={count}>
                            {count}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center h-11 px-6 rounded-lg bg-accent hover:bg-accent-hover text-white text-sm font-medium transition-colors whitespace-nowrap"
                    >
                      Request Early Access
                    </button>
                    <p className="text-xs text-ink-soft leading-relaxed">
                      By continuing, you acknowledge our{' '}
                      <a
                        href="/privacy-policy"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate('/privacy-policy');
                        }}
                        className="text-ink underline underline-offset-2 hover:text-accent"
                      >
                        Privacy Policy
                      </a>{' '}
                      and{' '}
                      <a
                        href="/terms-of-service"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate('/terms-of-service');
                        }}
                        className="text-ink underline underline-offset-2 hover:text-accent"
                      >
                        Terms of Service
                      </a>
                      . No payment card required.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
