'use client';

import { useState } from 'react';

import { Check } from 'lucide-react';

import { Button } from '@/app/(landing)/components/ui/button';
import { Card, CardContent } from '@/app/(landing)/components/ui/card';
import { Switch } from '@/app/(landing)/components/ui/switch';
import { cn } from '@/lib/utils';

const plans = [
  {
    name: 'Basic',
    monthlyPrice: '$149',
    yearlyPrice: '$119',
    description: 'For small contractors',
    features: [
      'Up to 10 projects per month',
      'NEC compliance verification',
      'Basic violation reports',
      'AutoCAD DWG support',
    ],
  },
  {
    name: 'Professional',
    monthlyPrice: '$299',
    yearlyPrice: '$249',
    features: [
      'All Basic features and...',
      'Unlimited projects',
      'Custom code libraries',
      'Advanced report customization',
      'Integration with permit systems',
      'Priority support',
    ],
  },
  {
    name: 'Enterprise',
    monthlyPrice: 'Custom',
    yearlyPrice: 'Custom',
    features: [
      'All Professional features and...',
      'On-premise deployment',
      'Custom LLM integration',
      'Multi-jurisdiction support',
      'API access for integrations',
      'Dedicated solution architect',
    ],
  },
];

export const Pricing = ({ className }: { className?: string }) => {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section className={cn('py-28 lg:py-32', className)}>
      <div className="container max-w-5xl">
        <div className="space-y-4 text-center">
          <h2 className="text-2xl font-semibold tracking-tight md:text-4xl lg:text-5xl">
            Pricing
          </h2>
          <p className="text-muted-foreground mx-auto max-w-xl leading-snug font-medium text-balance">
            Streamline your electrical permitting process with BuildComply.
            Choose the plan that fits your verification needs, from small projects
            to enterprise-wide implementations.
          </p>
        </div>

        <div className="mt-8 grid items-start gap-5 text-start md:mt-12 md:grid-cols-3 lg:mt-20">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`${plan.name === 'Professional'
                ? 'outline-primary origin-top outline-4'
                : ''
                }`}
            >
              <CardContent className="flex flex-col gap-7 px-6 py-5">
                <div className="space-y-2">
                  <h3 className="text-primary font-semibold">{plan.name}</h3>
                  <div className="space-y-1">
                    <div className="text-muted-foreground text-lg font-medium">
                      {isAnnual ? plan.yearlyPrice : plan.monthlyPrice}{' '}
                      {plan.name !== 'Enterprise' && (
                        <span className="text-muted-foreground">
                          per month/
                          {isAnnual ? 'year' : 'month'}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {plan.name !== 'Enterprise' ? (
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={isAnnual}
                      onCheckedChange={() => setIsAnnual(!isAnnual)}
                    />
                    <span className="text-sm font-medium">Billed annually</span>
                  </div>
                ) : (
                  <span className="text-muted-foreground text-sm">
                    Contact sales for pricing
                  </span>
                )}

                <div className="space-y-3">
                  {plan.features.map((feature) => (
                    <div
                      key={feature}
                      className="text-muted-foreground flex items-center gap-1.5"
                    >
                      <Check className="size-5 shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button
                  className="w-fit"
                  variant={plan.name === 'Professional' ? 'default' : 'outline'}
                >
                  {plan.name === 'Enterprise' ? 'Contact Sales' : 'Get started'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};