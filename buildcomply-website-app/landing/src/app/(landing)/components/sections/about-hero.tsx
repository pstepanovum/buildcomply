//===========================================================
// FILE: (landing)/components/sections/about-hero.tsx
//===========================================================

import { DashedLine } from '@/app/(landing)/components/dashed-line';

const stats = [
  {
    value: '85%',
    label: 'Rejection rate reduction',
  },
  {
    value: '1000+',
    label: 'Permits validated',
  },
  {
    value: '98%',
    label: 'Accuracy rate',
  },
  {
    value: '24/7',
    label: 'Pre-review validation',
  },
];

export function AboutHero() {
  return (
    <section className="">
      <div className="container flex max-w-5xl flex-col justify-between gap-8 md:gap-20 lg:flex-row lg:items-center lg:gap-24 xl:gap-24">
        <div className="flex-[1.5]">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
            Revolutionizing permit approvals
          </h1>

          <p className="text-muted-foreground mt-5 font-sans text-2xl font-medium md:text-3xl lg:text-4xl">
            AI-powered permit intelligence for the modern construction industry.
          </p>

          <p className="text-muted-foreground mt-8 hidden max-w-lg space-y-6 text-lg font-medium text-balance md:block lg:mt-12">
            BuildComply is transforming permit approvals through intelligent 
            pre-review validation. Our platform analyzes POC, electrical, and 
            all permit types against local standards like WASD requirements and 
            NEC using advanced AI and GIS integration, delivering instant 
            verification with actionable insights.
            <br />
            <br />
            We're committed to eliminating the bottlenecks in permit approvals - 
            reducing rejection rates by 80-90% while improving accuracy. Our 
            technology integrates seamlessly with existing workflows, helping 
            engineers, contractors, and reviewers navigate complex compliance 
            requirements with confidence.
          </p>
        </div>

        <div
          className={`relative flex flex-1 flex-col justify-center gap-3 pt-10 lg:ps-10 lg:pt-0`}
        >
          <DashedLine
            orientation="vertical"
            className="absolute top-0 left-0 max-lg:hidden"
          />
          <DashedLine
            orientation="horizontal"
            className="absolute top-0 lg:hidden"
          />
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <div className="font-sans text-4xl font-medium tracking-wide md:text-5xl">
                {stat.value}
              </div>
              <div className="text-muted-foreground font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}