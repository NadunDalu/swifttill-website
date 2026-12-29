import { useState } from 'react';
import { Check } from 'lucide-react';
import { PRICING_TIERS, type PricingTier } from '../data/catalog';

interface PricingSectionProps {
  onSelectPlan: (planId: PricingTier['id'], billingCycle: 'monthly' | 'annual') => void;
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('annual');

  return (
    <section id="pricing" className="py-16 md:py-24 border-b border-line">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-wide text-ink-soft mb-2">
              Pricing
            </p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.12] font-bold tracking-[-0.025em] text-ink text-balance">
              Clear software pricing. Flat tap rates.
            </h2>
            <p className="mt-3 text-base text-ink-muted leading-relaxed">
              No setup fees, no long-term lock-ins, and no mandatory reader bundles. Switch or cancel at any time.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Billing cycle"
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-subtle border border-line self-start md:self-auto"
          >
            <button
              role="tab"
              type="button"
              aria-selected={billing === 'monthly'}
              onClick={() => setBilling('monthly')}
              className={`h-9 px-4 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                billing === 'monthly'
                  ? 'bg-surface text-ink border border-line'
                  : 'text-ink-muted hover:text-ink border border-transparent'
              }`}
            >
              Monthly
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={billing === 'annual'}
              onClick={() => setBilling('annual')}
              className={`h-9 px-4 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                billing === 'annual'
                  ? 'bg-surface text-ink border border-line'
                  : 'text-ink-muted hover:text-ink border border-transparent'
              }`}
            >
              Annual · Save 20%
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {PRICING_TIERS.map((tier) => {
            const price = billing === 'annual' ? tier.annualMonthlyPrice : tier.monthlyPrice;
            const billedNote =
              price === 0
                ? 'Free forever for one location'
                : billing === 'annual'
                ? `Billed $${price * 12}/year per location`
                : 'Billed month to month per location';

            return (
              <div
                key={tier.id}
                className={`rounded-xl border p-6 md:p-8 flex flex-col justify-between bg-surface ${
                  tier.highlighted ? 'border-accent' : 'border-line'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-xl font-bold text-ink">{tier.name}</h3>
                    {tier.highlighted && (
                      <span className="text-xs font-medium text-accent">Most popular</span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-ink-muted leading-relaxed">{tier.tagline}</p>

                  <div className="mt-6 pb-6 border-b border-line">
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-4xl font-semibold tracking-tight text-ink tabular-nums">
                        ${price}
                      </span>
                      <span className="text-sm text-ink-soft">/ month</span>
                    </div>
                    <p className="mt-1.5 text-xs text-ink-soft">{billedNote}</p>
                    <p className="mt-2 font-mono text-xs font-medium text-ink tabular-nums">
                      {tier.transactionFee}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-ink-muted">
                        <Check
                          className="w-4 h-4 text-accent shrink-0 mt-0.5 stroke-[2]"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#access"
                  onClick={() => onSelectPlan(tier.id, billing)}
                  className={`mt-8 inline-flex items-center justify-center h-11 px-5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                    tier.highlighted
                      ? 'bg-accent hover:bg-accent-hover text-white'
                      : 'bg-canvas hover:bg-subtle text-ink border border-line-strong'
                  }`}
                >
                  {tier.ctaLabel}
                </a>
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-xs text-ink-soft">
          Rates shown apply to standard in-person contactless card and mobile wallet taps. Payouts deposit to any local bank account on the next business day.
        </p>
      </div>
    </section>
  );
}
