import { ArrowRight } from 'lucide-react';
import { GENERATED_IMAGES, HERO_METRICS } from '../data/catalog';
import { ImageWithFallback } from './ImageWithFallback';

export function HeroSection() {
  return (
    <section id="top" className="pt-12 pb-16 md:pt-16 md:pb-20 border-b border-line">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-wide text-ink-soft mb-4">
              Mobile point of sale · iOS and Android · Tap to Pay ready
            </p>
            <h1 className="font-display text-[clamp(2.25rem,4vw,3.75rem)] leading-[1.06] font-bold tracking-[-0.03em] text-ink text-balance">
              Ring up sales from any counter in seconds.
            </h1>
            <p className="mt-5 text-base md:text-lg leading-[1.6] text-ink-muted max-w-[52ch]">
              SwiftTill turns the phones your staff already carry into a dependable checkout terminal. Accept contactless cards with no extra reader, keep taking orders when Wi-Fi drops, and close out shifts cleanly.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#demo"
                className="inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-medium text-white bg-accent hover:bg-accent-hover rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Try Interactive Demo
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#pricing"
                className="inline-flex items-center h-11 text-sm font-medium text-ink hover:text-accent underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                View pricing
              </a>
            </div>

            <p className="mt-6 text-xs text-ink-soft">
              Encrypted contactless payments · No monthly hardware lease · Setup under 5 minutes
            </p>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="w-full rounded-xl overflow-hidden border border-line bg-subtle aspect-[4/3] lg:aspect-auto lg:min-h-[430px]">
              <ImageWithFallback
                src={GENERATED_IMAGES.heroCafe}
                alt="Barista completing a contactless card payment on a smartphone at a sunlit coffee shop counter"
                fallbackTitle="Contactless checkout on mobile with SwiftTill"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-line grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="flex flex-col">
              <span className="font-mono text-2xl md:text-[28px] font-semibold tracking-tight text-ink tabular-nums">
                {metric.value}
              </span>
              <span className="mt-1.5 text-sm font-medium text-ink">
                {metric.label}
              </span>
              <span className="mt-0.5 text-xs text-ink-soft leading-relaxed">
                {metric.detail}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
