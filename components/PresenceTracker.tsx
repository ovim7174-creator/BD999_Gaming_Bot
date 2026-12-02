'use client';

import { useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { auth, db, firebaseConfigured } from '@/lib/firebase';

/** Firestore heartbeat presence. onlineUntil lets listeners expire stale sessions after an abrupt close. */
export function PresenceTracker() {
  useEffect(() => {
    if (!firebaseConfigured) return;
    let stopHeartbeat: (() => void) | undefined;
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      stopHeartbeat?.();
      if (!user) return;
      const ref = doc(db, 'users', user.uid);
      let writing = false;
      const beat = async (online: boolean) => {
        if (writing) return;
        writing = true;
        try {
          const until = new Date(Date.now() + (online ? 90_000 : 0));
          await setDoc(ref, {
            uid: user.uid,
            displayName: user.displayName || 'Player',
            email: user.email || '',
            online,
            lastSeen: serverTimestamp(),
            onlineUntil: until,
          }, { merge: true });
        } catch (error) { console.warn('Presence update failed; check Firestore rules.', error); }
        finally { writing = false; }
      };
      void beat(true);
      const timer = window.setInterval(() => { if (document.visibilityState === 'visible') void beat(true); }, 30_000);
      const onPageHide = () => { void beat(false); };
      window.addEventListener('pagehide', onPageHide);
      stopHeartbeat = () => { window.clearInterval(timer); window.removeEventListener('pagehide', onPageHide); void beat(false); };
    });
    return () => { unsubscribe(); stopHeartbeat?.(); };
  }, []);
  return null;
}
