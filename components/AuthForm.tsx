'use client';
import { FormEvent, useState } from 'react';
import Link from 'next/link';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { auth, db, firebaseConfigured } from '@/lib/firebase';
export function AuthForm({ mode }: { mode: 'login' | 'register' }) {
  const register = mode === 'register';
  const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError('');
    if (!firebaseConfigured) { setError('Firebase is not configured. Add the NEXT_PUBLIC_FIREBASE_* values from .env.example.'); setBusy(false); return; }
    const form = new FormData(event.currentTarget); const email = String(form.get('email')); const password = String(form.get('password')); const name = String(form.get('name') || 'Player');
    try {
      if (register) { const result = await createUserWithEmailAndPassword(auth, email, password); await updateProfile(result.user, { displayName: name }); await setDoc(doc(db, 'users', result.user.uid), { displayName: name, email, createdAt: serverTimestamp(), walletBalance: 0, vipTier: 'free' }); }
      else await signInWithEmailAndPassword(auth, email, password);
      window.location.assign('/profile');
    } catch (e) { setError(e instanceof Error ? e.message : 'Authentication failed.'); } finally { setBusy(false); }
  }
  return <div className="authForm"><Link href="/">← Back to home</Link><label>{register ? 'JOIN THE COMMUNITY' : 'WELCOME BACK'}</label><h2>{register ? 'Create your account' : 'Log in to BD999'}</h2><p>{register ? 'Your next great game is a click away.' : 'Enter your details to continue your journey.'}</p>{error && <p className="notice" role="alert">{error}</p>}<form onSubmit={submit}>{register && <label>Player name<input name="name" required placeholder="How should we call you?"/></label>}<label>Email address<input name="email" required type="email" placeholder="you@example.com" autoComplete="email"/></label><label>Password<input name="password" required minLength={8} type="password" placeholder="At least 8 characters" autoComplete={register ? 'new-password' : 'current-password'}/></label><button className="button gold" disabled={busy}>{busy ? 'Please wait…' : register ? 'Create account ↗' : 'Log in ↗'}</button></form><p className="authSwitch">{register ? 'Already have an account?' : 'New to BD999?'} <Link href={register ? '/login' : '/register'}>{register ? 'Log in' : 'Create account'}</Link></p></div>;
}
