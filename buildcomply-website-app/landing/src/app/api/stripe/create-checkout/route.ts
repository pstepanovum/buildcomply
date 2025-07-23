//=============================================================
// FILE: app/api/stripe/create-checkout/route.ts - FIXED VERSION
//=============================================================

import { NextRequest, NextResponse } from 'next/server'

import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-06-30.basil',
})

// Import the plans configuration to stay in sync
import { getStripePriceAmount } from '@/lib/config/plans'

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const { planName, billingPeriod, userId, userEmail } = await request.json()

    if (!planName || !billingPeriod || !userId || !userEmail) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Handle enterprise plan - redirect to contact instead of checkout
    if (planName.toLowerCase() === 'enterprise') {
      return NextResponse.json(
        {
          error: 'Enterprise plan requires custom pricing. Please contact sales.',
          redirectTo: '/contact',
        },
        { status: 400 },
      )
    }

    // Get base URL with fallback
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://buildcomply-website.vercel.app'

    if (!baseUrl) {
      console.error('NEXT_PUBLIC_BASE_URL environment variable is not set')
      return NextResponse.json({ error: 'Server configuration error' }, { status: 500 })
    }

    // Validate plan
    const normalizedPlan = planName.toLowerCase()
    if (!['starter', 'professional'].includes(normalizedPlan)) {
      return NextResponse.json(
        {
          error: `Invalid plan selected: ${planName}. Available plans: starter, professional`,
        },
        { status: 400 },
      )
    }

    // Get correct price amount using the plans configuration
    const unitAmount = getStripePriceAmount(normalizedPlan as 'starter' | 'professional', billingPeriod)

    // Determine billing interval
    const interval = billingPeriod === 'yearly' ? 'year' : 'month'

    console.warn('Creating checkout session:', {
      plan: normalizedPlan,
      billingPeriod,
      unitAmount: `$${unitAmount / 100}`,
      interval,
      userId,
      userEmail,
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
        planName: normalizedPlan, // This will be 'starter' or 'professional'
        billingPeriod,
      },
      success_url: `${baseUrl}/dashboard?success=true&plan=${normalizedPlan}`,
      cancel_url: `${baseUrl}/upgrade?canceled=true`,
      allow_promotion_codes: true,
      billing_address_collection: 'required',
      tax_id_collection: {
        enabled: true,
      },
    })

    console.warn('✅ Checkout session created successfully:', {
      sessionId: session.id,
      metadata: session.metadata,
    })

    return NextResponse.json({
      sessionId: session.id,
      url: session.url,
    })
  } catch (error) {
    console.error('❌ Stripe checkout error:', error)
    return NextResponse.json(
      {
        error: 'Failed to create checkout session',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 },
    )
  }
}
