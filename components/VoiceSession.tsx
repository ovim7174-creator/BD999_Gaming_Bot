'use client';
import { useState } from 'react';
import { LiveKitRoom, VideoConference } from '@livekit/components-react';
import '@livekit/components-styles';
import { auth } from '@/lib/firebase';

export function VoiceSession({ roomName }: { roomName: string }) {
  const [session, setSession] = useState<{ token: string; serverUrl: string } | null>(null);
  const [error, setError] = useState('');
  async function connect() {
    try {
      setError('');
      const user = auth.currentUser;
      if (!user) throw new Error('Log in before joining voice chat.');
      const idToken = await user.getIdToken();
      const response = await fetch('/api/voice-token', { method: 'POST', headers: { authorization: `Bearer ${idToken}`, 'content-type': 'application/json' }, body: JSON.stringify({ roomName }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Could not connect.');
      setSession(result);
    } catch (e) { setError(e instanceof Error ? e.message : 'Could not connect to voice chat.'); }
  }
  if (session) return <div className="livekit-shell"><LiveKitRoom token={session.token} serverUrl={session.serverUrl} connect audio video data className="livekit-room"><VideoConference /></LiveKitRoom><button className="button outline" onClick={() => setSession(null)}>Leave voice chat</button></div>;
  return <div className="voice-connect"><button className="button gold" onClick={connect}>🎙 Connect voice chat</button>{error && <p className="notice" role="alert">{error}</p>}</div>;
}
