import { NextResponse } from 'next/server';
import { verifiedUser } from '@/lib/firebase-admin';
export async function POST(request: Request) {
  try {
    const user = await verifiedUser(request);
    const { roomName } = await request.json();
    const room = String(roomName || '').trim().slice(0, 100);
    if (!room) return NextResponse.json({ error: 'A room name is required.' }, { status: 400 });
    const key = process.env.LIVEKIT_API_KEY, secret = process.env.LIVEKIT_API_SECRET;
    if (!key || !secret || !process.env.NEXT_PUBLIC_LIVEKIT_URL) return NextResponse.json({ error: 'Voice service is not configured yet.' }, { status: 503 });
    const { AccessToken } = await import('livekit-server-sdk');
    const token = new AccessToken(key, secret, { identity: user.uid, ttl: '1h', metadata: JSON.stringify({ name: user.name || user.email || 'Player' }) });
    token.addGrant({ roomJoin: true, room, canPublish: true, canSubscribe: true });
    return NextResponse.json({ token: await token.toJwt(), serverUrl: process.env.NEXT_PUBLIC_LIVEKIT_URL });
  } catch (error) { return NextResponse.json({ error: error instanceof Error ? error.message : 'Unable to join voice room.' }, { status: 401 }); }
}
