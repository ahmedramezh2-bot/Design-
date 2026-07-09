'use client';

import { PLANS } from '@/lib/data';
import RevealText from '../ui/RevealText';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';

export default function Pricing() {
  return (
    <section id="pricing" className="section relative">
      <div className="shell">
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-white/20" />
              <span className="eyebrow">Engagements</span>
            </div>
            <RevealText
              as="h2"
              className="mt-6 max-w-2xl font-display text-display-sm font-light text-bone"
            >
              Clear scope. Considered pricing.
            </RevealText>
          </div>
          <p className="max-w-sm text-sm text-silver">
            Every engagement is tailored, but here’s where most partnerships begin. Final quotes
            follow a short discovery call.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {PLANS.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.08} className="h-full">
              <div
                className={`card-sheen relative flex h-full flex-col rounded-card border p-9 transition-all duration-500 ease-expo hover:-translate-y-1 ${
                  plan.featured
                    ? 'border-white/20 bg-gradient-to-b from-graphite to-carbon'
                    : 'border-white/[0.06] bg-graphite/30 hover:border-white/15'
                }`}
              >
                {plan.featured && (
                  <span className="absolute right-6 top-6 rounded-full bg-bone px-3 py-1 text-[0.6rem] font-medium uppercase tracking-wide text-obsidian">
                    Most chosen
                  </span>
                )}
                <h3 className="font-display text-2xl font-light text-bone">{plan.name}</h3>
                <p className="mt-2 min-h-[2.5rem] text-sm text-silver">{plan.summary}</p>

                <div className="mt-6 flex items-end gap-2">
                  {plan.cadence && <span className="mb-1.5 text-xs text-smoke">{plan.cadence}</span>}
                  <span className="metal-text font-display text-5xl font-light">{plan.price}</span>
                </div>

                <div className="my-8 hairline" />

                <ul className="flex flex-1 flex-col gap-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-mist">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-silver" />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-9">
                  <Button
                    href="#contact"
                    variant={plan.featured ? 'solid' : 'ghost'}
                    cursor="Start"
                    className="w-full"
                  >
                    {plan.name === 'Enterprise' ? 'Let’s talk' : 'Start your project'}
                  </Button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
