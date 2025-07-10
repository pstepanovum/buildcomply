'use client'

import { useState } from 'react'
import type { FC } from 'react'

import { Check, ChevronsUpDown } from 'lucide-react'

import { Button } from '@/app/(landing)/components/ui/button'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/app/(landing)/components/ui/collapsible'

interface FeatureSection {
  id: string
  category: string
  features: {
    id: string
    name: string
    starter: string | boolean
    professional: string | boolean
    enterprise: string | boolean
  }[]
}

const pricingPlans = [
  {
    id: 'starter',
    name: 'Starter',
    button: {
      text: 'Get started',
      variant: 'outline' as const,
    },
  },
  {
    id: 'professional',
    name: 'Professional',
    button: {
      text: 'Get started',
      variant: 'outline' as const,
    },
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    button: {
      text: 'Contact Sales',
      variant: 'outline' as const,
    },
  },
]

const comparisonFeatures: FeatureSection[] = [
  {
    id: 'usage-limits',
    category: 'Usage Limits',
    features: [
      {
        id: 'team-members',
        name: 'Team Members',
        starter: '5',
        professional: 'Unlimited',
        enterprise: 'Unlimited',
      },
      {
        id: 'permit-reviews',
        name: 'Permit Reviews/Month',
        starter: '25',
        professional: 'Unlimited',
        enterprise: 'Unlimited',
      },
      {
        id: 'projects',
        name: 'Projects',
        starter: '10',
        professional: 'Unlimited',
        enterprise: 'Unlimited',
      },
    ],
  },
  {
    id: 'plan-types',
    category: 'Plan Types',
    features: [
      {
        id: 'poc-permits',
        name: 'POC Permits',
        starter: true,
        professional: true,
        enterprise: true,
      },
      {
        id: 'electrical-plans',
        name: 'Electrical Plans',
        starter: false,
        professional: true,
        enterprise: true,
      },
      {
        id: 'multi-plan-validation',
        name: 'Multi-Plan Validation',
        starter: false,
        professional: true,
        enterprise: true,
      },
      {
        id: 'custom-plan-types',
        name: 'Custom Plan Types',
        starter: false,
        professional: false,
        enterprise: true,
      },
    ],
  },
  {
    id: 'features',
    category: 'Features',
    features: [
      {
        id: 'basic-compliance',
        name: 'Basic Compliance Reports',
        starter: true,
        professional: true,
        enterprise: true,
      },
      {
        id: 'gis-integration',
        name: 'GIS Integration',
        starter: false,
        professional: true,
        enterprise: true,
      },
      {
        id: 'historical-learning',
        name: 'Historical Case Learning',
        starter: false,
        professional: true,
        enterprise: true,
      },
      {
        id: 'custom-jurisdiction',
        name: 'Custom Jurisdiction Rules',
        starter: false,
        professional: false,
        enterprise: true,
      },
      {
        id: 'api-access',
        name: 'API Access',
        starter: false,
        professional: false,
        enterprise: true,
      },
    ],
  },
  {
    id: 'support',
    category: 'Support',
    features: [
      {
        id: 'email-support',
        name: 'Email Support',
        starter: true,
        professional: true,
        enterprise: true,
      },
      {
        id: 'priority-support',
        name: 'Priority Support',
        starter: false,
        professional: true,
        enterprise: true,
      },
      {
        id: 'account-manager',
        name: 'Dedicated Account Manager',
        starter: false,
        professional: false,
        enterprise: true,
      },
      {
        id: 'sla-guarantee',
        name: 'SLA Guarantee',
        starter: false,
        professional: false,
        enterprise: true,
      },
    ],
  },
]

const PricingComparison: FC = () => {
  const [selectedPlan, setSelectedPlan] = useState(1) // Default to Professional plan

  return (
    <section className="pb-28 lg:py-32">
      <div className="container">
        <PlanHeaders selectedPlan={selectedPlan} onPlanChange={setSelectedPlan} />
        <FeatureSections selectedPlan={selectedPlan} />
      </div>
    </section>
  )
}

interface PlanHeadersProps {
  selectedPlan: number
  onPlanChange: (index: number) => void
}

const PlanHeaders: FC<PlanHeadersProps> = ({ selectedPlan, onPlanChange }) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="">
      {/* Mobile View */}
      <div className="md:hidden">
        <Collapsible open={isOpen} onOpenChange={setIsOpen} className="">
          <div className="flex items-center justify-between border-b py-4">
            <CollapsibleTrigger className="flex items-center gap-2">
              <h3 className="text-2xl font-semibold">{pricingPlans[selectedPlan].name}</h3>
              <ChevronsUpDown className={`size-5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </CollapsibleTrigger>
            <Button variant={pricingPlans[selectedPlan].button.variant} className="w-fit">
              {pricingPlans[selectedPlan].button.text}
            </Button>
          </div>
          <CollapsibleContent className="flex flex-col space-y-2 p-2">
            {pricingPlans.map(
              (plan, index) =>
                index !== selectedPlan && (
                  <Button
                    size="lg"
                    variant="secondary"
                    key={plan.id}
                    onClick={(): void => {
                      onPlanChange(index)
                      setIsOpen(false)
                    }}>
                    {plan.name}
                  </Button>
                ),
            )}
          </CollapsibleContent>
        </Collapsible>
      </div>

      {/* Desktop View */}
      <div className="grid grid-cols-4 gap-4 max-md:hidden">
        <div className="col-span-1 max-md:hidden"></div>

        {pricingPlans.map((plan, _index) => (
          <div key={plan.id} className="">
            <h3 className="mb-3 text-2xl font-semibold">{plan.name}</h3>
            <Button variant={plan.button.variant} className="">
              {plan.button.text}
            </Button>
          </div>
        ))}
      </div>
    </div>
  )
}

interface FeatureSectionsProps {
  selectedPlan: number
}

const FeatureSections: FC<FeatureSectionsProps> = ({ selectedPlan }) => (
  <>
    {comparisonFeatures.map((section) => (
      <div key={section.id} className="">
        <div className="border-primary/40 border-b py-4">
          <h3 className="text-lg font-semibold">{section.category}</h3>
        </div>
        {section.features.map((feature) => (
          <div key={feature.id} className="text-primary grid grid-cols-2 font-medium max-md:border-b md:grid-cols-4">
            <span className="inline-flex items-center py-4">{feature.name}</span>
            {/* Mobile View - Only Selected Plan */}
            <div className="md:hidden">
              <div className="flex items-center gap-1 py-4 md:border-b">
                {(() => {
                  const value = [feature.starter, feature.professional, feature.enterprise][selectedPlan]
                  return typeof value === 'boolean' ? (
                    value ? (
                      <Check className="size-5" />
                    ) : null
                  ) : (
                    <div className="flex items-center gap-1">
                      <Check className="size-4" />
                      <span>{value}</span>
                    </div>
                  )
                })()}
              </div>
            </div>
            {/* Desktop View - All Plans */}
            <div className="hidden md:col-span-3 md:grid md:grid-cols-3 md:gap-4">
              {[
                { id: 'starter', value: feature.starter },
                { id: 'professional', value: feature.professional },
                { id: 'enterprise', value: feature.enterprise },
              ].map((plan) => (
                <div key={`${feature.id}-${plan.id}`} className="flex items-center gap-1 border-b py-4">
                  {typeof plan.value === 'boolean' ? (
                    plan.value ? (
                      <Check className="size-5" />
                    ) : null
                  ) : (
                    <div className="flex items-center gap-1">
                      <Check className="size-4" />
                      <span>{plan.value}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    ))}
  </>
)

export default PricingComparison
