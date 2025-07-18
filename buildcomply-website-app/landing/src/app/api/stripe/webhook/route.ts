//=============================================================
// FILE: app/api/stripe/webhook/route.ts
//=============================================================

import { NextRequest, NextResponse } from 'next/server'

import { doc, updateDoc, serverTimestamp } from 'firebase/firestore'
import Stripe from 'stripe'

import { db } from '@/lib/firebase'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-06-30.basil',
})

const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET!

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const body = await request.text()
    const signature = request.headers.get('stripe-signature')!

    let event: Stripe.Event

    try {
      event = stripe.webhooks.constructEvent(body, signature, endpointSecret)
    } catch (err) {
      console.error('Webhook signature verification failed:', err)
      return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
    }

    console.warn('Stripe webhook event:', event.type)

    // Handle the event
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session
        await handleCheckoutCompleted(session)
        break
      }

      case 'customer.subscription.updated':
      case 'customer.subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription
        await handleSubscriptionChange(subscription)
        break
      }

      case 'invoice.payment_succeeded': {
        const invoice = event.data.object as Stripe.Invoice
        await handlePaymentSucceeded(invoice)
        break
      }

      case 'invoice.payment_failed': {
        const invoice = event.data.object as Stripe.Invoice
        await handlePaymentFailed(invoice)
        break
      }

      default:
        console.warn(`Unhandled event type: ${event.type}`)
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json({ error: 'Webhook handler failed' }, { status: 500 })
  }
}

async function handleCheckoutCompleted(session: Stripe.Checkout.Session): Promise<void> {
  try {
    const { userId, planName, billingPeriod } = session.metadata!

    // Map plan names to subscription tiers
    const tierMap: Record<string, string> = {
      starter: 'starter',
      professional: 'professional',
    }

    const subscriptionTier = tierMap[planName.toLowerCase()] || 'starter'

    // Update user document in Firestore
    await updateDoc(doc(db, 'users', userId), {
      subscriptionTier,
      billingPeriod,
      stripeCustomerId: session.customer as string,
      stripeSubscriptionId: session.subscription as string,
      subscriptionStatus: 'active',
      updatedAt: serverTimestamp(),
    })

    console.warn('User subscription updated:', {
      userId,
      subscriptionTier,
      billingPeriod,
    })
  } catch (error) {
    console.error('Error handling checkout completed:', error)
  }
}

async function handleSubscriptionChange(subscription: Stripe.Subscription): Promise<void> {
  try {
    const status = subscription.status
    const isActive = status === 'active' || status === 'trialing'

    console.warn('Subscription changed:', {
      subscriptionId: subscription.id,
      status,
      isActive,
    })

    // TODO: Update user subscription status in Firestore
    // This would require querying for the user with this subscription ID
  } catch (error) {
    console.error('Error handling subscription change:', error)
  }
}

async function handlePaymentSucceeded(invoice: Stripe.Invoice): Promise<void> {
  try {
    // Type assertion to access subscription property safely
    const invoiceWithSubscription = invoice as Stripe.Invoice & {
      subscription?: string | Stripe.Subscription
    }

    const subscriptionId =
      typeof invoiceWithSubscription.subscription === 'string'
        ? invoiceWithSubscription.subscription
        : invoiceWithSubscription.subscription?.id

    console.warn('Payment succeeded for subscription:', subscriptionId)

    // TODO: Update payment history, send confirmation email, etc.
  } catch (error) {
    console.error('Error handling payment succeeded:', error)
  }
}

async function handlePaymentFailed(invoice: Stripe.Invoice): Promise<void> {
  try {
    // Type assertion to access subscription property safely
    const invoiceWithSubscription = invoice as Stripe.Invoice & {
      subscription?: string | Stripe.Subscription
    }

    const subscriptionId =
      typeof invoiceWithSubscription.subscription === 'string'
        ? invoiceWithSubscription.subscription
        : invoiceWithSubscription.subscription?.id

    console.warn('Payment failed for subscription:', subscriptionId)

    // TODO: Handle failed payment - notify user, update status, etc.
  } catch (error) {
    console.error('Error handling payment failed:', error)
  }
}
