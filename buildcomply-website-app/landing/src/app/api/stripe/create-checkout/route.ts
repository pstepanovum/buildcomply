//=============================================================
// FILE: app/api/stripe/create-checkout/route.ts - WITH PROMO CODE SUPPORT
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
    const { planName, billingPeriod, userId, userEmail, promoCode } = await request.json()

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
      promoCode: promoCode || 'none',
    })

    // Validate promo code if provided
    let validPromoCode: string | undefined = undefined
    if (promoCode && typeof promoCode === 'string' && promoCode.trim()) {
      try {
        // Fetch the promotion code from Stripe to validate it exists and is active
        const promoCodes = await stripe.promotionCodes.list({
          code: promoCode.trim(),
          active: true,
          limit: 1,
        })

        if (promoCodes.data.length > 0) {
          validPromoCode = promoCodes.data[0].id
          console.warn('✅ Valid promo code found:', promoCode)
        } else {
          console.warn('⚠️ Invalid or inactive promo code:', promoCode)
          // You can choose to either reject the request or proceed without the promo code
          // For now, we'll proceed without it
        }
      } catch (error) {
        console.error('❌ Error validating promo code:', error)
        // Proceed without promo code if validation fails
      }
    }

    // Prepare discounts array
    const discounts: Array<{ promotion_code?: string }> = []
    if (validPromoCode) {
      discounts.push({ promotion_code: validPromoCode })
    }

    // Create Stripe checkout session with dynamic pricing
    const sessionConfig: Stripe.Checkout.SessionCreateParams = {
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
        promoCode: promoCode || '',
      },
      success_url: `${baseUrl}/dashboard?success=true&plan=${normalizedPlan}`,
      cancel_url: `${baseUrl}/upgrade?canceled=true`,
      allow_promotion_codes: !validPromoCode, // Only allow manual entry if no promo code was pre-applied
      billing_address_collection: 'required',
      tax_id_collection: {
        enabled: true,
      },
    }

    // Add discounts if we have a valid promo code
    if (discounts.length > 0) {
      sessionConfig.discounts = discounts
    }

    const session = await stripe.checkout.sessions.create(sessionConfig)

    console.warn('✅ Checkout session created successfully:', {
      sessionId: session.id,
      metadata: session.metadata,
      discountsApplied: discounts.length > 0 ? 'Yes' : 'No',
    })

    return NextResponse.json({
      sessionId: session.id,
      url: session.url,
      promoCodeApplied: !!validPromoCode,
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
