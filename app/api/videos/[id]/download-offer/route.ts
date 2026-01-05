import { NextRequest, NextResponse } from 'next/server';
import { priceDownloadCents } from '@/lib/pricing';
export async function GET(_: NextRequest, { params }: { params: { id: string } }) {
  // TODO: fetch video duration + user verification + premium status from DB
  const durationSec = 60; const verified = true; const premium = true;
  const priceCents = verified ? priceDownloadCents(durationSec, premium) : null;
  return NextResponse.json({ requiresVerification: !verified, eligibleForFree: verified && premium, priceCents });
}
