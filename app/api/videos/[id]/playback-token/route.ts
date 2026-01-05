import { NextRequest, NextResponse } from 'next/server';
import Mux from '@mux/mux-node';
const jwt = Mux.JWT;
export async function GET(_: NextRequest, { params }: { params: { id: string } }) {
  // TODO: authz: check view entitlement
  const playbackId = 'REPLACE_WITH_DB_LOOKUP';
  const token = jwt.signPlaybackId(playbackId, { type: 'video', expiration: Math.floor(Date.now()/1000) + 3600 });
  return NextResponse.json({ playbackId, token });
}
