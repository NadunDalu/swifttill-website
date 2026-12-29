import { GENERATED_IMAGES } from '../data/catalog';
import { ImageWithFallback } from './ImageWithFallback';

const CLOSEOUT_ROWS = [
  { label: 'Card & wallet taps', count: '142 sales', amount: '$2,184.50' },
  { label: 'Cash drawer', count: '19 sales', amount: '$218.00' },
  { label: 'Staff tips pooled', count: '3 shifts', amount: '$246.40' },
  { label: 'Refunds issued', count: '1 ticket', amount: '-$14.00' },
];

const QUEUE_ROWS = [
  { id: 'ST-4812', time: '11:04', mode: 'Queued offline', amount: '$18.50' },
  { id: 'ST-4813', time: '11:09', mode: 'Queued offline', amount: '$9.25' },
  { id: 'ST-4814', time: '11:14', mode: 'Synced automatically', amount: '$32.00' },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-16 md:py-24 border-b border-line">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium tracking-wide text-ink-soft mb-2">
            Capabilities
          </p>
          <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.12] font-bold tracking-[-0.025em] text-ink text-balance">
            Built for fast lines, tight counters, and patchy Wi-Fi.
          </h2>
          <p className="mt-3 text-base text-ink-muted leading-relaxed">
            Every workflow trims seconds off checkout without crowding your counter with leased cables, card docks, or desktop terminals.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 01: Wide Card — Tap to Pay */}
          <article className="lg:col-span-2 rounded-xl border border-line bg-surface overflow-hidden flex flex-col">
            <div className="aspect-[16/9] w-full bg-subtle overflow-hidden border-b border-line">
              <ImageWithFallback
                src={GENERATED_IMAGES.featureTap}
                alt="Minimalist smartphone and matte contactless payment card resting on cool gray stone"
                fallbackTitle="Direct Tap to Pay on iPhone and Android"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="p-6 md:p-8 flex flex-col justify-between gap-4">
              <div>
                <h3 className="font-display text-xl md:text-2xl font-bold tracking-tight text-ink">
                  01. Tap to Pay with zero extra readers
                </h3>
                <p className="mt-2.5 text-base text-ink-muted leading-relaxed max-w-[60ch]">
                  Accept Visa, Mastercard, Apple Pay, and Google Pay directly against the back of any NFC-enabled smartphone. No Bluetooth pairing delays, dead dongles, or replacement cables to order.
                </p>
              </div>
              <p className="text-xs text-ink-soft">
                EMV contactless certified · End-to-end encrypted · Next-business-day payouts
              </p>
            </div>
          </article>

          {/* 02: Tall Typographic Card — Offline Mode */}
          <article className="lg:col-span-1 rounded-xl border border-line bg-surface p-6 md:p-8 flex flex-col justify-between gap-6">
            <div>
              <h3 className="font-display text-xl font-bold tracking-tight text-ink">
                02. Offline mode that never drops a sale
              </h3>
              <p className="mt-2.5 text-sm md:text-[15px] text-ink-muted leading-relaxed">
                Keep ringing up customers through street-fair dead zones or router resets. Encrypted transactions queue on-device and reconcile automatically once signal returns.
              </p>
            </div>

            <div className="border-t border-line pt-4">
              <p className="text-xs font-medium text-ink-soft mb-3">Local ledger sequence</p>
              <ul className="divide-y divide-line">
                {QUEUE_ROWS.map((row) => (
                  <li key={row.id} className="py-2.5 flex items-center justify-between gap-3">
                    <div>
                      <p className="font-mono text-xs font-medium text-ink tabular-nums">
                        {row.id} · {row.time}
                      </p>
                      <p className="text-xs text-ink-soft">{row.mode}</p>
                    </div>
                    <span className="font-mono text-sm font-medium text-ink tabular-nums">
                      {row.amount}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* 03: Single Card — Shift Closeout */}
          <article className="lg:col-span-1 rounded-xl border border-line bg-surface p-6 md:p-8 flex flex-col justify-between gap-6">
            <div>
              <h3 className="font-display text-xl font-bold tracking-tight text-ink">
                03. Two-minute shift closeout
              </h3>
              <p className="mt-2.5 text-sm md:text-[15px] text-ink-muted leading-relaxed">
                Reconcile card totals, cash drops, refunds, and pooled staff tips in one clean summary emailed straight to bookkeeping at closing.
              </p>
            </div>

            <div className="border-t border-line pt-4">
              <div className="flex items-baseline justify-between mb-3">
                <span className="text-xs font-medium text-ink-soft">Evening summary</span>
                <span className="font-mono text-xs text-ink-soft tabular-nums">162 tickets</span>
              </div>
              <ul className="divide-y divide-line">
                {CLOSEOUT_ROWS.map((row) => (
                  <li key={row.label} className="py-2.5 flex items-center justify-between gap-3 text-sm">
                    <div>
                      <p className="text-ink font-medium">{row.label}</p>
                      <p className="text-xs text-ink-soft">{row.count}</p>
                    </div>
                    <span className="font-mono font-medium text-ink tabular-nums">
                      {row.amount}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="pt-3 mt-1 border-t border-line-strong flex items-baseline justify-between">
                <span className="text-sm font-semibold text-ink">Net settled</span>
                <span className="font-mono text-base font-semibold text-accent tabular-nums">
                  $2,634.90
                </span>
              </div>
            </div>
          </article>

          {/* 04: Wide Card — Live Inventory */}
          <article className="lg:col-span-2 rounded-xl border border-line bg-surface overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch">
            <div className="md:col-span-6 p-6 md:p-8 flex flex-col justify-between gap-6">
              <div>
                <h3 className="font-display text-xl md:text-2xl font-bold tracking-tight text-ink">
                  04. Live inventory synced across every phone
                </h3>
                <p className="mt-2.5 text-base text-ink-muted leading-relaxed">
                  Sell the last stoneware mug on the floor or the final loaf at the window and every other staff handset updates instantly—stopping double-sold items before they happen.
                </p>
              </div>
              <div className="pt-4 border-t border-line grid grid-cols-2 gap-4">
                <div>
                  <span className="font-mono text-xl font-semibold text-ink tabular-nums">
                    &lt; 250ms
                  </span>
                  <p className="text-xs text-ink-soft mt-0.5">Cross-device stock sync</p>
                </div>
                <div>
                  <span className="font-mono text-xl font-semibold text-ink tabular-nums">
                    0 spreadsheets
                  </span>
                  <p className="text-xs text-ink-soft mt-0.5">Auto low-stock reminders</p>
                </div>
              </div>
            </div>
            <div className="md:col-span-6 aspect-[4/3] md:aspect-auto min-h-[260px] bg-subtle border-t md:border-t-0 md:border-l border-line overflow-hidden">
              <ImageWithFallback
                src={GENERATED_IMAGES.featureRetail}
                alt="Boutique shop owner updating handmade stoneware inventory on a smartphone"
                fallbackTitle="Real-time retail inventory on mobile"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
