'use client';

import { useState } from 'react';

import { Check, ChevronsUpDown } from 'lucide-react';

import { Button } from '@/app/(landing)/components/ui/button';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/app/(landing)/components/ui/collapsible';

interface FeatureSection {
  category: string;
  features: {
    name: string;
    starter: string | boolean;
    professional: string | boolean;
    enterprise: string | boolean;
  }[];
}

const pricingPlans = [
  {
    name: 'Starter',
    button: {
      text: 'Get started',
      variant: 'outline' as const,
    },
  },
  {
    name: 'Professional',
    button: {
      text: 'Get started',
      variant: 'outline' as const,
    },
  },
  {
    name: 'Enterprise',
    button: {
      text: 'Contact Sales',
      variant: 'outline' as const,
    },
  },
];

const comparisonFeatures: FeatureSection[] = [
  {
    category: 'Usage Limits',
    features: [
      {
        name: 'Team Members',
        starter: '5',
        professional: 'Unlimited',
        enterprise: 'Unlimited',
      },
      {
        name: 'Permit Reviews/Month',
        starter: '25',
        professional: 'Unlimited',
        enterprise: 'Unlimited',
      },
      {
        name: 'Projects',
        starter: '10',
        professional: 'Unlimited',
        enterprise: 'Unlimited',
      },
    ],
  },
  {
    category: 'Plan Types',
    features: [
      {
        name: 'POC Permits',
        starter: true,
        professional: true,
        enterprise: true,
      },
      {
        name: 'Electrical Plans',
        starter: false,
        professional: true,
        enterprise: true,
      },
      {
        name: 'Multi-Plan Validation',
        starter: false,
        professional: true,
        enterprise: true,
      },
      {
        name: 'Custom Plan Types',
        starter: false,
        professional: false,
        enterprise: true,
      },
    ],
  },
  {
    category: 'Features',
    features: [
      {
        name: 'Basic Compliance Reports',
        starter: true,
        professional: true,
        enterprise: true,
      },
      {
        name: 'GIS Integration',
        starter: false,
        professional: true,
        enterprise: true,
      },
      {
        name: 'Historical Case Learning',
        starter: false,
        professional: true,
        enterprise: true,
      },
      {
        name: 'Custom Jurisdiction Rules',
        starter: false,
        professional: false,
        enterprise: true,
      },
      {
        name: 'API Access',
        starter: false,
        professional: false,
        enterprise: true,
      },
    ],
  },
  {
    category: 'Support',
    features: [
      {
        name: 'Email Support',
        starter: true,
        professional: true,
        enterprise: true,
      },
      {
        name: 'Priority Support',
        starter: false,
        professional: true,
        enterprise: true,
      },
      {
        name: 'Dedicated Account Manager',
        starter: false,
        professional: false,
        enterprise: true,
      },
      {
        name: 'SLA Guarantee',
        starter: false,
        professional: false,
        enterprise: true,
      },
    ],
  },
];

const PricingComparison = () => {
  const [selectedPlan, setSelectedPlan] = useState(1); // Default to Professional plan

  return (
    <section className="pb-28 lg:py-32">
      <div className="container">
        <PlanHeaders
          selectedPlan={selectedPlan}
          onPlanChange={setSelectedPlan}
        />
        <FeatureSections selectedPlan={selectedPlan} />
      </div>
    </section>
  );
};

const PlanHeaders = ({
  selectedPlan,
  onPlanChange,
}: {
  selectedPlan: number;
  onPlanChange: (index: number) => void;
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="">
      {/* Mobile View */}
      <div className="md:hidden">
        <Collapsible open={isOpen} onOpenChange={setIsOpen} className="">
          <div className="flex items-center justify-between border-b py-4">
            <CollapsibleTrigger className="flex items-center gap-2">
              <h3 className="text-2xl font-semibold">
                {pricingPlans[selectedPlan].name}
              </h3>
              <ChevronsUpDown
                className={`size-5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
              />
            </CollapsibleTrigger>
            <Button
              variant={pricingPlans[selectedPlan].button.variant}
              className="w-fit"
            >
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
                    key={index}
                    onClick={() => {
                      onPlanChange(index);
                      setIsOpen(false);
                    }}
                  >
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

        {pricingPlans.map((plan, index) => (
          <div key={index} className="">
            <h3 className="mb-3 text-2xl font-semibold">{plan.name}</h3>
            <Button variant={plan.button.variant} className="">
              {plan.button.text}
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};

const FeatureSections = ({ selectedPlan }: { selectedPlan: number }) => (
  <>
    {comparisonFeatures.map((section, sectionIndex) => (
      <div key={sectionIndex} className="">
        <div className="border-primary/40 border-b py-4">
          <h3 className="text-lg font-semibold">{section.category}</h3>
        </div>
        {section.features.map((feature, featureIndex) => (
          <div
            key={featureIndex}
            className="text-primary grid grid-cols-2 font-medium max-md:border-b md:grid-cols-4"
          >
            <span className="inline-flex items-center py-4">
              {feature.name}
            </span>
            {/* Mobile View - Only Selected Plan */}
            <div className="md:hidden">
              <div className="flex items-center gap-1 py-4 md:border-b">
                {(() => {
                  const value = [
                    feature.starter,
                    feature.professional,
                    feature.enterprise,
                  ][selectedPlan];
                  return typeof value === 'boolean' ? (
                    value ? (
                      <Check className="size-5" />
                    ) : null
                  ) : (
                    <div className="flex items-center gap-1">
                      <Check className="size-4" />
                      <span>{value}</span>
                    </div>
                  );
                })()}
              </div>
            </div>
            {/* Desktop View - All Plans */}
            <div className="hidden md:col-span-3 md:grid md:grid-cols-3 md:gap-4">
              {[feature.starter, feature.professional, feature.enterprise].map(
                (value, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-1 border-b py-4"
                  >
                    {typeof value === 'boolean' ? (
                      value ? (
                        <Check className="size-5" />
                      ) : null
                    ) : (
                      <div className="flex items-center gap-1">
                        <Check className="size-4" />
                        <span>{value}</span>
                      </div>
                    )}
                  </div>
                ),
              )}
            </div>
          </div>
        ))}
      </div>
    ))}
  </>
);

export default PricingComparison;