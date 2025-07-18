//=============================================================
// FILE: app/api/stripe/create-checkout/route.ts
//=============================================================

import { NextRequest, NextResponse } from 'next/server'

import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-06-30.basil',
})

// Define your plans with correct yearly pricing (annual amount, not monthly)
const PLANS = {
  starter: {
    monthlyPrice: 19900, // $199.00 per month
    yearlyPrice: 190800, // $1,908.00 per year ($159/month × 12)
  },
  professional: {
    monthlyPrice: 39900, // $399.00 per month
    yearlyPrice: 382800, // $3,828.00 per year ($319/month × 12)
  },
} as const

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const { planName, billingPeriod, userId, userEmail } = await request.json()

    if (!planName || !billingPeriod || !userId || !userEmail) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Get base URL with fallback
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://buildcomply-website.vercel.app'

    if (!baseUrl) {
      console.error('NEXT_PUBLIC_BASE_URL environment variable is not set')
      return NextResponse.json({ error: 'Server configuration error' }, { status: 500 })
    }

    // Validate plan
    const normalizedPlan = planName.toLowerCase() as keyof typeof PLANS
    if (!PLANS[normalizedPlan]) {
      return NextResponse.json({ error: 'Invalid plan selected' }, { status: 400 })
    }

    // Get price based on billing period
    const priceKey = billingPeriod === 'yearly' ? 'yearlyPrice' : 'monthlyPrice'
    const unitAmount = PLANS[normalizedPlan][priceKey]

    // Determine billing interval
    const interval = billingPeriod === 'yearly' ? 'year' : 'month'

    console.warn('Creating checkout session:', {
      plan: normalizedPlan,
      billingPeriod,
      unitAmount: `$${unitAmount / 100}`,
      interval,
    })

    // Create Stripe checkout session with dynamic pricing
    const session = await stripe.checkout.sessions.create({
      customer_email: userEmail,
      payment_method_types: ['card'],
      mode: 'subscription',
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `${planName.charAt(0).toUpperCase() + planName.slice(1)} Plan`,
              description: `${planName.charAt(0).toUpperCase() + planName.slice(1)} subscription - ${billingPeriod} billing`,
            },
            unit_amount: unitAmount,
            recurring: {
              interval,
              interval_count: 1,
            },
          },
          quantity: 1,
        },
      ],
      metadata: {
        userId,
        planName: normalizedPlan,
        billingPeriod,
      },
      success_url: `${baseUrl}/dashboard?success=true`,
      cancel_url: `${baseUrl}/upgrade?canceled=true`,
      allow_promotion_codes: true,
      billing_address_collection: 'required',
      tax_id_collection: {
        enabled: true,
      },
    })

    return NextResponse.json({
      sessionId: session.id,
      url: session.url,
    })
  } catch (error) {
    console.error('Stripe checkout error:', error)
    return NextResponse.json({ error: 'Failed to create checkout session' }, { status: 500 })
  }
}
