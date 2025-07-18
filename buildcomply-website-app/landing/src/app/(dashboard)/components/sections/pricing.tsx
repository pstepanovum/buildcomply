//=======================================================
// FILE: (dashboard)/components/sections/pricing.tsx
//=======================================================

'use client'

import { useState } from 'react'
import type { FC } from 'react'

import { useRouter } from 'next/navigation'

import { Check, X, Loader2 } from 'lucide-react'

import { Button } from '@/app/(landing)/components/ui/button'
import { Card, CardContent } from '@/app/(landing)/components/ui/card'
import { Switch } from '@/app/(landing)/components/ui/switch'
import { useAuth } from '@/contexts/AuthContext'
import { PLANS } from '@/lib/config/plans'
import { cn } from '@/lib/utils'

interface PricingProps {
  className?: string
}

export const Pricing: FC<PricingProps> = ({ className }) => {
  const [isAnnual, setIsAnnual] = useState(true)
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null)
  const router = useRouter()
  const { user, userProfile } = useAuth()

  const handleGetStarted = async (planId: string): Promise<void> => {
    if (!user || !userProfile) {
      router.push('/login')
      return
    }

    if (planId === 'enterprise') {
      // For enterprise, navigate to contact page
      router.push('/contact')
      return
    }

    setLoadingPlan(planId)

    try {
      // Create Stripe checkout session
      const response = await fetch('/api/stripe/create-checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          planName: planId,
          billingPeriod: isAnnual ? 'yearly' : 'monthly',
          userId: user.uid,
          userEmail: userProfile.email,
        }),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || 'Failed to create checkout session')
      }

      const { url } = await response.json()

      // Redirect to Stripe checkout
      window.location.href = url
    } catch (error) {
      console.error('Checkout error:', error)
      // TODO: Replace with proper toast/notification system
      console.error('Failed to start checkout. Please try again.')
    } finally {
      setLoadingPlan(null)
    }
  }

  const handleClose = (): void => {
    router.push('/dashboard')
  }

  return (
    <section className={cn('relative py-18 lg:py-22', className)}>
      {/* Close Button */}
      <Button variant="ghost" size="icon" className="hover:bg-muted absolute top-4 right-4 z-10" onClick={handleClose}>
        <X className="size-5" />
        <span className="sr-only">Close and return to dashboard</span>
      </Button>

      <div className="container max-w-5xl">
        <div className="space-y-4 text-center">
          <h2 className="text-2xl font-semibold tracking-tight md:text-4xl lg:text-5xl">Upgrade Your Plan</h2>
          <p className="text-muted-foreground mx-auto max-w-xl leading-snug font-medium text-balance">
            Unlock advanced permit validation features and increase your project capacity. Choose the plan that scales
            with your business needs and accelerates your permit approval process.
          </p>
        </div>

        <div className="mt-8 grid items-start gap-5 text-start md:mt-12 md:grid-cols-3 lg:mt-20">
          {PLANS.map((plan) => (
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
                          per month
                          {isAnnual ? ', billed annually' : ''}
                        </span>
                      )}
                    </div>
                    {plan.name !== 'Enterprise' && isAnnual && plan.monthlyPriceCents > 0 && (
                      <div className="text-xs font-medium text-green-600">
                        Save{' '}
                        {Math.round(((plan.monthlyPriceCents - plan.yearlyPriceCents) / plan.monthlyPriceCents) * 100)}%
                        annually
                      </div>
                    )}
                  </div>
                </div>

                {plan.name !== 'Enterprise' ? (
                  <div className="flex items-center gap-2">
                    <Switch checked={isAnnual} onCheckedChange={(): void => setIsAnnual(!isAnnual)} />
                    <span className="text-sm font-medium">Annual billing</span>
                  </div>
                ) : (
                  <span className="text-muted-foreground text-sm">Contact sales for custom pricing</span>
                )}

                <div className="space-y-3">
                  {plan.features.map((feature) => (
                    <div key={feature} className="text-muted-foreground flex items-center gap-1.5">
                      <Check className="size-5 shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button
                  className="w-full"
                  variant={plan.name === 'Professional' ? 'default' : 'outline'}
                  onClick={(): void => {
                    handleGetStarted(plan.id)
                  }}
                  disabled={loadingPlan === plan.id}>
                  {loadingPlan === plan.id ? (
                    <>
                      <Loader2 className="mr-2 size-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>{plan.name === 'Enterprise' ? 'Contact Sales' : 'Upgrade to ' + plan.name}</>
                  )}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground text-sm">
            All plans include secure data handling, regular updates, and 30-day money-back guarantee.
          </p>
        </div>
      </div>
    </section>
  )
}
