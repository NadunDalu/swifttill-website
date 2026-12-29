import { GENERATED_IMAGES } from '../data/catalog';
import { ImageWithFallback } from './ImageWithFallback';

const STORIES = [
  {
    id: 'larkin-bakery',
    business: 'Larkin & Sons Bakery',
    location: 'Bath, UK · 3 mobile counters',
    metric: '-42% queue wait time',
    metricContext: 'Saturday 8am–11am rush over 90 days',
    quote:
      'We replaced one bolted-down register with three phones along the pastry window. Now bakers take orders directly while bagging loaves, and morning lines clear nearly twice as fast.',
    attribution: 'Claire Larkin, Owner',
    image: GENERATED_IMAGES.storyBakery,
    imageAlt: 'Bakery team member ringing up a morning pastry order on a handheld smartphone at Larkin & Sons Bakery',
    beforeAfter: 'Before: 1 countertop terminal, 7-minute peak line · After: 3 SwiftTill phones, under 4 minutes',
  },
  {
    id: 'northline-goods',
    business: 'Northline Goods',
    location: 'Bristol, UK · Weekend craft markets',
    metric: '100% orders captured offline',
    metricContext: 'Across 14 outdoor market dates with patchy 4G',
    quote:
      'Street-market signal dies right when lunch crowds arrive. SwiftTill kept queuing every leather cardholder and canvas tote without a single awkward retry, then settled the whole batch before we packed the van.',
    attribution: 'Hannah Mercer, Operations Lead',
    image: GENERATED_IMAGES.storyMarket,
    imageAlt: 'Merchant smiling while accepting a contactless card payment on a smartphone at an outdoor market stall',
    beforeAfter: 'Before: Lost 8–12 sales per rainy market day · After: Zero dropped taps in 14 consecutive events',
  },
];

export function StoriesSection() {
  return (
    <section id="stories" className="py-16 md:py-24 border-b border-line bg-surface">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium tracking-wide text-ink-soft mb-2">
            Field notes
          </p>
          <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.12] font-bold tracking-[-0.025em] text-ink text-balance">
            How independent shops run faster lines on phones.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {STORIES.map((story) => (
            <article
              key={story.id}
              className="rounded-xl border border-line bg-canvas overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] w-full bg-subtle overflow-hidden border-b border-line">
                  <ImageWithFallback
                    src={story.image}
                    alt={story.imageAlt}
                    fallbackTitle={story.business}
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                <div className="p-6 md:p-8">
                  <p className="text-xs text-ink-soft">
                    {story.business} · {story.location}
                  </p>
                  <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="font-mono text-2xl font-semibold text-accent tabular-nums">
                      {story.metric}
                    </span>
                    <span className="text-xs text-ink-muted">{story.metricContext}</span>
                  </div>

                  <blockquote className="mt-5 text-base leading-relaxed text-ink">
                    “{story.quote}”
                  </blockquote>
                </div>
              </div>

              <div className="px-6 md:px-8 pb-6 md:pb-8 pt-4 border-t border-line">
                <p className="text-sm font-semibold text-ink">{story.attribution}</p>
                <p className="mt-1 text-xs text-ink-soft leading-relaxed">
                  {story.beforeAfter}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
