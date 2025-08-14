//=============================================================
// FILE: lib/config/plans.ts
//=============================================================

export const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    monthlyPrice: '$10',
    yearlyPrice: '$8', // This should show the monthly equivalent when paid yearly
    monthlyPriceCents: 1000, // $10 per month
    yearlyPriceCents: 800, // $8 per month when billed annually (total: $96/year)
    yearlyTotalCents: 9600, // Total annual price: $96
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
    id: 'professional',
    name: 'Professional',
    monthlyPrice: '$20',
    yearlyPrice: '$16', // Monthly equivalent when paid yearly
    monthlyPriceCents: 2000, // $20 per month
    yearlyPriceCents: 1600, // $16 per month when billed annually (total: $192/year)
    yearlyTotalCents: 19200, // Total annual price: $192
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
    id: 'enterprise',
    name: 'Enterprise',
    monthlyPrice: 'Custom',
    yearlyPrice: 'Custom',
    monthlyPriceCents: 0,
    yearlyPriceCents: 0,
    yearlyTotalCents: 0,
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
] as const

export type PlanId = 'starter' | 'professional' | 'enterprise'

export const getPlanById = (id: PlanId): (typeof PLANS)[number] | undefined => {
  return PLANS.find((plan) => plan.id === id)
}

export const getPlanPrice = (planId: PlanId, billingPeriod: 'monthly' | 'yearly'): number => {
  const plan = getPlanById(planId)
  if (!plan) return 0

  if (billingPeriod === 'yearly') {
    // Return the total yearly amount for Stripe
    return plan.yearlyTotalCents || plan.yearlyPriceCents * 12
  }

  return plan.monthlyPriceCents
}

// Helper function to get the correct Stripe price for checkout
export const getStripePriceAmount = (planId: PlanId, billingPeriod: 'monthly' | 'yearly'): number => {
  const plan = getPlanById(planId)
  if (!plan) return 0

  if (billingPeriod === 'yearly') {
    // For yearly billing, return the total annual amount
    return plan.yearlyTotalCents || plan.yearlyPriceCents * 12
  }

  return plan.monthlyPriceCents
}
