'use client'

import { useState } from 'react'
import type { FC } from 'react'

import { useRouter } from 'next/navigation'

import { Check } from 'lucide-react'

import { Button } from '@/app/(landing)/components/ui/button'
import { Card, CardContent } from '@/app/(landing)/components/ui/card'
import { Switch } from '@/app/(landing)/components/ui/switch'
import { cn } from '@/lib/utils'

const plans = [
  {
    id: 'starter',
    name: 'Starter',
    monthlyPrice: '$199',
    yearlyPrice: '$159',
    description: 'For small contractors and engineers',
    features: [
      { id: 'starter-reviews', text: 'Up to 25 permit reviews per month' },
      { id: 'starter-poc', text: 'POC permit validation' },
      { id: 'starter-reports', text: 'Basic compliance reports' },
      { id: 'starter-files', text: 'DWG and PDF plan support' },
      { id: 'starter-support', text: 'Email support' },
    ],
  },
  {
    id: 'professional',
    name: 'Professional',
    monthlyPrice: '$399',
    yearlyPrice: '$319',
    features: [
      { id: 'pro-starter', text: 'All Starter features and...' },
      { id: 'pro-unlimited', text: 'Unlimited permit reviews' },
      { id: 'pro-multiplan', text: 'Multi-plan type support (POC, electrical, etc.)' },
      { id: 'pro-gis', text: 'GIS integration and geolocation validation' },
      { id: 'pro-analytics', text: 'Advanced compliance analytics' },
      { id: 'pro-standards', text: 'WASD and NEC standards library' },
      { id: 'pro-support', text: 'Priority support' },
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    monthlyPrice: 'Custom',
    yearlyPrice: 'Custom',
    features: [
      { id: 'ent-pro', text: 'All Professional features and...' },
      { id: 'ent-jurisdiction', text: 'Custom jurisdiction integration' },
      { id: 'ent-whitelabel', text: 'White-label deployment' },
      { id: 'ent-api', text: 'API access for integrations' },
      { id: 'ent-learning', text: 'Historical case learning' },
      { id: 'ent-architect', text: 'Dedicated solution architect' },
      { id: 'ent-sla', text: 'SLA guarantees' },
    ],
  },
]

interface PricingProps {
  className?: string
}

export const Pricing: FC<PricingProps> = ({ className }) => {
  const [isAnnual, setIsAnnual] = useState(true)
  const router = useRouter()

  const handleGetStarted = (planName: string): void => {
    if (planName === 'Enterprise') {
      // For enterprise, could navigate to contact page or open contact modal
      router.push('/contact')
    } else {
      // For Starter and Professional plans, navigate to signup
      router.push('/signup')
    }
  }

  return (
    <section className={cn('py-18 lg:py-22', className)}>
      <div className="container max-w-5xl">
        <div className="space-y-4 text-center">
          <h2 className="text-2xl font-semibold tracking-tight md:text-4xl lg:text-5xl">Pricing</h2>
          <p className="text-muted-foreground mx-auto max-w-xl leading-snug font-medium text-balance">
            Streamline your permit approval process with BuildComply. Choose the plan that fits your permit review
            needs, from small projects to enterprise-wide implementations.
          </p>
        </div>

        <div className="mt-8 grid items-start gap-5 text-start md:mt-12 md:grid-cols-3 lg:mt-20">
          {plans.map((plan) => (
            <Card
              key={plan.id}
              className={`${plan.name === 'Professional' ? 'outline-primary origin-top outline-4' : ''}`}>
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
                    <Switch checked={isAnnual} onCheckedChange={(): void => setIsAnnual(!isAnnual)} />
                    <span className="text-sm font-medium">Billed annually</span>
                  </div>
                ) : (
                  <span className="text-muted-foreground text-sm">Contact sales for pricing</span>
                )}

                <div className="space-y-3">
                  {plan.features.map((feature) => (
                    <div key={feature.id} className="text-muted-foreground flex items-center gap-1.5">
                      <Check className="size-5 shrink-0" />
                      <span className="text-sm">{feature.text}</span>
                    </div>
                  ))}
                </div>

                <Button
                  className="w-fit"
                  variant={plan.name === 'Professional' ? 'default' : 'outline'}
                  onClick={(): void => handleGetStarted(plan.name)}>
                  {plan.name === 'Enterprise' ? 'Contact Sales' : 'Get started'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
