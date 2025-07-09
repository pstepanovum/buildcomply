'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

import { Check, X } from 'lucide-react';

import { Button } from '@/app/(landing)/components/ui/button';
import { Card, CardContent } from '@/app/(landing)/components/ui/card';
import { Switch } from '@/app/(landing)/components/ui/switch';
import { cn } from '@/lib/utils';

const plans = [
  {
    name: 'Starter',
    monthlyPrice: '$199',
    yearlyPrice: '$159',
    description: 'For small contractors and engineers',
    features: [
      'Up to 25 permit reviews per month',
      'POC permit validation',
      'Basic compliance reports',
      'DWG and PDF plan support',
      'Email support',
    ],
  },
  {
    name: 'Professional',
    monthlyPrice: '$399',
    yearlyPrice: '$319',
    features: [
      'All Starter features and...',
      'Unlimited permit reviews',
      'Multi-plan type support (POC, electrical, etc.)',
      'GIS integration and geolocation validation',
      'Advanced compliance analytics',
      'WASD and NEC standards library',
      'Priority support',
    ],
  },
  {
    name: 'Enterprise',
    monthlyPrice: 'Custom',
    yearlyPrice: 'Custom',
    features: [
      'All Professional features and...',
      'Custom jurisdiction integration',
      'White-label deployment',
      'API access for integrations',
      'Historical case learning',
      'Dedicated solution architect',
      'SLA guarantees',
    ],
  },
];

export const Pricing = ({ className }: { className?: string }) => {
  const [isAnnual, setIsAnnual] = useState(true);
  const router = useRouter();

  const handleGetStarted = (planName: string) => {
    if (planName === 'Enterprise') {
      // For enterprise, could navigate to contact page or open contact modal
      router.push('/contact');
    } else {
      // For Starter and Professional plans, this will be integrated with Stripe
      // For now, navigate to signup or handle stripe checkout
      router.push('/signup');
    }
  };

  const handleClose = () => {
    router.push('/dashboard');
  };

  return (
    <section className={cn('py-18 lg:py-22 relative', className)}>
      {/* Close Button */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute top-4 right-4 z-10 hover:bg-muted"
        onClick={handleClose}
      >
        <X className="size-5" />
        <span className="sr-only">Close and return to dashboard</span>
      </Button>

      <div className="container max-w-5xl">
        <div className="space-y-4 text-center">
          <h2 className="text-2xl font-semibold tracking-tight md:text-4xl lg:text-5xl">
            Upgrade Your Plan
          </h2>
          <p className="text-muted-foreground mx-auto max-w-xl leading-snug font-medium text-balance">
            Unlock advanced permit validation features and increase your project capacity.
            Choose the plan that scales with your business needs and accelerates your permit approval process.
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
                          per month
                          {isAnnual ? ', billed annually' : ''}
                        </span>
                      )}
                    </div>
                    {plan.name !== 'Enterprise' && isAnnual && (
                      <div className="text-xs text-green-600 font-medium">
                        Save {Math.round(((parseFloat(plan.monthlyPrice.replace('$', '')) - parseFloat(plan.yearlyPrice.replace('$', ''))) / parseFloat(plan.monthlyPrice.replace('$', ''))) * 100)}% annually
                      </div>
                    )}
                  </div>
                </div>

                {plan.name !== 'Enterprise' ? (
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={isAnnual}
                      onCheckedChange={() => setIsAnnual(!isAnnual)}
                    />
                    <span className="text-sm font-medium">Annual billing</span>
                  </div>
                ) : (
                  <span className="text-muted-foreground text-sm">
                    Contact sales for custom pricing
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
                  className="w-full"
                  variant={plan.name === 'Professional' ? 'default' : 'outline'}
                  onClick={() => handleGetStarted(plan.name)}
                >
                  {plan.name === 'Enterprise' ? 'Contact Sales' : 'Upgrade to ' + plan.name}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            All plans include secure data handling, regular updates, and 30-day money-back guarantee.
          </p>
        </div>
      </div>
    </section>
  );
};