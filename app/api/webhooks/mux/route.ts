import { NextRequest, NextResponse } from 'next/server';
import Mux from '@mux/mux-node';
const webhookSecret = process.env.MUX_WEBHOOK_SECRET!;
export async function POST(req: NextRequest) {
  const buf = Buffer.from(await req.arrayBuffer());
  const sig = req.headers.get('mux-signature') || '';
  const evt = Mux.Webhooks.verifyHeader(buf, sig, webhookSecret);
  if (evt.type === 'video.asset.ready') {
    const data: any = evt.data;
    // TODO: persist data.id (asset), data.playback_ids[0].id, data.duration
  }
  return NextResponse.json({ ok: true });
}
