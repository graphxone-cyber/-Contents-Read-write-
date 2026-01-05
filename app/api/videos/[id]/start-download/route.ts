import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import Mux from '@mux/mux-node';
import { priceDownloadCents } from '@/lib/pricing';
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2023-10-16' });
export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const { durationSec } = await req.json();
  // TODO: fetch verified/premium from DB
  const verified = true; const premium = false;
  if (!verified) return NextResponse.json({ error: 'Verification required' }, { status: 403 });
  const amount = priceDownloadCents(durationSec, premium);
  if (amount === 0) {
    const playbackId = 'REPLACE_WITH_DB_LOOKUP';
    const token = Mux.JWT.signPlaybackId(playbackId, { type: 'video', expiration: Math.floor(Date.now()/1000) + 600 });
    const url = `https://stream.mux.com/${playbackId}/medium.mp4?download=1&token=${token}`;
    return NextResponse.json({ downloadUrl: url });
  }
  const pi = await stripe.paymentIntents.create({ amount, currency: 'usd', automatic_payment_methods: { enabled: true } });
  return NextResponse.json({ clientSecret: pi.client_secret });
}
