'use server';

import { redirect } from 'next/navigation';
import Stripe from 'stripe';
import { headers } from 'next/headers';
import { APP_URL } from '@/lib/constants';

// Stripe webhook endpoint for checkout completion is handled by the main application, not this marketing site.

export async function createCheckoutSession() {
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: '2024-06-20',
    typescript: true,
  });

  const origin = headers().get('origin') || 'http://localhost:9002';

  try {
    const checkoutSession = await stripe.checkout.sessions.create({
      mode: 'subscription',
      line_items: [
        {
          price: process.env.STRIPE_PRICE_ID!,
          quantity: 1,
        },
      ],
      success_url: `${APP_URL}/welcome`,
      cancel_url: `${origin}/pricing?canceled=true`,
    });

    if (!checkoutSession.url) {
      throw new Error('Could not create checkout session');
    }

    redirect(checkoutSession.url);
  } catch (error) {
    console.error('Error creating Stripe checkout session:', error);
    redirect('/pricing?error=Could not connect to payment provider.');
  }
}
