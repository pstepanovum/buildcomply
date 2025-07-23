//=============================================================
// FILE: app/api/stripe/webhook/route.ts - DEBUG VERSION
//=============================================================

import { NextRequest, NextResponse } from 'next/server'

import { doc, updateDoc, serverTimestamp, getDoc } from 'firebase/firestore'
import Stripe from 'stripe'

import { db } from '@/lib/firebase'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-06-30.basil',
})

const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET!

export async function POST(request: NextRequest): Promise<NextResponse> {
  console.warn('🔔 WEBHOOK CALLED - Starting processing...')

  try {
    const body = await request.text()
    const signature = request.headers.get('stripe-signature')!

    console.warn('📝 Webhook body length:', body.length)
    console.warn('🔑 Signature present:', !!signature)
    console.warn('🔐 Endpoint secret configured:', !!endpointSecret)

    let event: Stripe.Event

    try {
      event = stripe.webhooks.constructEvent(body, signature, endpointSecret)
      console.warn('✅ Webhook signature verified successfully')
    } catch (err) {
      console.error('❌ Webhook signature verification failed:', err)
      return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
    }

    console.warn('🎯 Event type received:', event.type)
    console.warn('📊 Event ID:', event.id)
    console.warn('🕒 Event created:', new Date(event.created * 1000).toISOString())

    // Handle the event
    switch (event.type) {
      case 'checkout.session.completed': {
        console.warn('💳 Processing checkout.session.completed event')
        const session = event.data.object as Stripe.Checkout.Session

        // Log session details
        console.warn('🏷️ Session metadata:', JSON.stringify(session.metadata, null, 2))
        console.warn('💰 Session amount:', session.amount_total)
        console.warn('👤 Customer:', session.customer)
        console.warn('📧 Customer email:', session.customer_email)
        console.warn('📝 Subscription ID:', session.subscription)
        console.warn('🎯 Payment status:', session.payment_status)

        await handleCheckoutCompleted(session)
        break
      }

      case 'customer.subscription.updated':
      case 'customer.subscription.deleted': {
        console.warn('📋 Processing subscription change event')
        const subscription = event.data.object as Stripe.Subscription
        await handleSubscriptionChange(subscription)
        break
      }

      case 'invoice.payment_succeeded': {
        console.warn('💵 Processing payment succeeded event')
        const invoice = event.data.object as Stripe.Invoice
        await handlePaymentSucceeded(invoice)
        break
      }

      case 'invoice.payment_failed': {
        console.warn('💸 Processing payment failed event')
        const invoice = event.data.object as Stripe.Invoice
        await handlePaymentFailed(invoice)
        break
      }

      default:
        console.warn(`❓ Unhandled event type: ${event.type}`)
    }

    console.warn('✅ Webhook processing completed successfully')
    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('💥 CRITICAL WEBHOOK ERROR:', error)
    if (error instanceof Error) {
      console.error('Error message:', error.message)
      console.error('Error stack:', error.stack)
    }
    return NextResponse.json({ error: 'Webhook handler failed' }, { status: 500 })
  }
}

async function handleCheckoutCompleted(session: Stripe.Checkout.Session): Promise<void> {
  try {
    console.warn('🎯 Starting handleCheckoutCompleted')
    console.warn('📊 Full session object keys:', Object.keys(session))

    if (!session.metadata) {
      console.error('❌ No metadata found in session!')
      console.warn('📋 Available session data:', {
        id: session.id,
        customer: session.customer,
        customer_email: session.customer_email,
        subscription: session.subscription,
        payment_status: session.payment_status,
      })
      return
    }

    const { userId, planName, billingPeriod } = session.metadata
    console.warn('🔍 Extracted metadata:', { userId, planName, billingPeriod })

    if (!userId || !planName) {
      console.error('❌ Missing required metadata:', { userId, planName, billingPeriod })
      return
    }

    // Verify user exists first
    console.warn('👤 Checking if user exists in Firestore:', userId)
    const userDoc = await getDoc(doc(db, 'users', userId))
    if (!userDoc.exists()) {
      console.error('❌ User not found in Firestore:', userId)
      return
    }

    const currentUserData = userDoc.data()
    console.warn('📋 Current user data:', {
      uid: currentUserData?.uid,
      email: currentUserData?.email,
      subscriptionTier: currentUserData?.subscriptionTier,
      subscriptionStatus: currentUserData?.subscriptionStatus,
    })

    // Map plan names to subscription tiers
    const tierMap: Record<string, string> = {
      starter: 'starter',
      professional: 'professional',
      enterprise: 'enterprise',
    }

    const normalizedPlanName = planName.toLowerCase().trim()
    const subscriptionTier = tierMap[normalizedPlanName]

    console.warn('🎯 Plan mapping:', {
      originalPlan: planName,
      normalizedPlan: normalizedPlanName,
      mappedTier: subscriptionTier,
    })

    if (!subscriptionTier) {
      console.error('❌ Invalid plan name received:', planName, 'normalized:', normalizedPlanName)
      console.error('Available tiers:', Object.keys(tierMap))
      return
    }

    const updateData = {
      subscriptionTier,
      billingPeriod: billingPeriod || 'monthly',
      stripeCustomerId: session.customer as string,
      stripeSubscriptionId: session.subscription as string,
      subscriptionStatus: 'active',
      updatedAt: serverTimestamp(),
    }

    console.warn('💾 Attempting to update user with data:', updateData)

    // Update user document in Firestore
    await updateDoc(doc(db, 'users', userId), updateData)

    console.warn('✅ User subscription updated successfully!')

    // Verify the update worked
    const updatedUserDoc = await getDoc(doc(db, 'users', userId))
    const updatedUserData = updatedUserDoc.data()
    console.warn('🔄 Post-update verification:', {
      subscriptionTier: updatedUserData?.subscriptionTier,
      subscriptionStatus: updatedUserData?.subscriptionStatus,
      stripeCustomerId: updatedUserData?.stripeCustomerId,
      stripeSubscriptionId: updatedUserData?.stripeSubscriptionId,
    })
  } catch (error) {
    console.error('💥 Error in handleCheckoutCompleted:', error)
    if (error instanceof Error) {
      console.error('Error message:', error.message)
      console.error('Error stack:', error.stack)
    }
  }
}

async function handleSubscriptionChange(subscription: Stripe.Subscription): Promise<void> {
  try {
    const status = subscription.status
    const isActive = status === 'active' || status === 'trialing'

    console.warn('📋 Subscription changed:', {
      subscriptionId: subscription.id,
      status,
      isActive,
      customerId: subscription.customer,
    })
  } catch (error) {
    console.error('Error handling subscription change:', error)
  }
}

async function handlePaymentSucceeded(invoice: Stripe.Invoice): Promise<void> {
  try {
    const invoiceWithSubscription = invoice as Stripe.Invoice & {
      subscription?: string | Stripe.Subscription
    }

    const subscriptionId =
      typeof invoiceWithSubscription.subscription === 'string'
        ? invoiceWithSubscription.subscription
        : invoiceWithSubscription.subscription?.id

    console.warn('💵 Payment succeeded for subscription:', subscriptionId)
  } catch (error) {
    console.error('Error handling payment succeeded:', error)
  }
}

async function handlePaymentFailed(invoice: Stripe.Invoice): Promise<void> {
  try {
    const invoiceWithSubscription = invoice as Stripe.Invoice & {
      subscription?: string | Stripe.Subscription
    }

    const subscriptionId =
      typeof invoiceWithSubscription.subscription === 'string'
        ? invoiceWithSubscription.subscription
        : invoiceWithSubscription.subscription?.id

    console.warn('💸 Payment failed for subscription:', subscriptionId)
  } catch (error) {
    console.error('Error handling payment failed:', error)
  }
}
