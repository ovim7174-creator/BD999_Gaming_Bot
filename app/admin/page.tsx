'use client';
import { useEffect, useMemo, useState } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { useAuth } from '@/components/AuthProvider';
import { auth, db, firebaseConfigured } from '@/lib/firebase';

type Metrics = { totalUsers: number; onlineUsers: number; activeRooms: number; totalGiftsSent: number; revenue: number; vipUsers: number; familyCount: number; daily: { label: string; users: number; gifts: number }[] };
const zero: Metrics = { totalUsers: 0, onlineUsers: 0, activeRooms: 0, totalGiftsSent: 0, revenue: 0, vipUsers: 0, familyCount: 0, daily: [] };
export default function Admin() {
  const { user } = useAuth(); const [metrics, setMetrics] = useState(zero); const [error, setError] = useState(''); const [loading, setLoading] = useState(true); const [tick, setTick] = useState(Date.now());
  useEffect(() => { const timer = window.setInterval(() => setTick(Date.now()), 15_000); return () => window.clearInterval(timer); }, []);
  useEffect(() => {
    if (!firebaseConfigured || !user) { setLoading(false); setError('Sign in with an authorized admin account.'); return; }
    let cancelled = false; const values: Record<string, any[]> = { users: [], rooms: [], giftTransactions: [], wallets: [], vip: [], families: [] };
    const unsubs = Object.keys(values).map((name) => onSnapshot(collection(db, name), (snapshot) => {
      if (cancelled) return;
      values[name] = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      const onlineUsers = values.users.filter((x) => x.online === true && x.onlineUntil?.toMillis?.() > Date.now()).length;
      const tx = values.giftTransactions; const revenue = values.wallets.reduce((sum, w) => sum + (Number(w.totalRevenue) || 0), 0) + tx.reduce((sum, t) => sum + (Number(t.amount) || Number(t.cost) || 0), 0);
      const byDay = new Map<string, { users: number; gifts: number }>();
      for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); byDay.set(d.toLocaleDateString(undefined, { weekday: 'short' }), { users: 0, gifts: 0 }); }
      values.users.forEach((x) => { const date = x.createdAt?.toDate?.(); if (date) { const key = date.toLocaleDateString(undefined, { weekday: 'short' }); if (byDay.has(key)) byDay.get(key)!.users++; } });
      tx.forEach((x) => { const date = x.createdAt?.toDate?.(); if (date) { const key = date.toLocaleDateString(undefined, { weekday: 'short' }); if (byDay.has(key)) byDay.get(key)!.gifts++; } });
      setMetrics({ totalUsers: values.users.length, onlineUsers, activeRooms: values.rooms.filter((x) => x.status === 'active' || x.active === true).length, totalGiftsSent: tx.length, revenue, vipUsers: values.vip.filter((x) => x.active === true || x.status === 'active').length, familyCount: values.families.length, daily: [...byDay].map(([label, d]) => ({ label, ...d })) });
      setLoading(false); setError('');
    }, (e) => { if (!cancelled) { setError(e.message || 'Admin analytics listener failed.'); setLoading(false); } }));
    return () => { cancelled = true; unsubs.forEach((unsub) => unsub()); };
  }, [user]);
  const cards = useMemo(() => [['Total Users', metrics.totalUsers], ['Online Users', metrics.onlineUsers], ['Active Rooms', metrics.activeRooms], ['Total Gifts Sent', metrics.totalGiftsSent], ['Revenue', `৳ ${metrics.revenue.toLocaleString()}`], ['VIP Users', metrics.vipUsers], ['Family Count', metrics.familyCount]] as const, [metrics]);
  if (loading) return <div className="wrap"><p className="notice">Connecting to live dashboard…</p></div>;
  return <div className="wrap"><header className="pageHead"><label>LIVE ADMIN ANALYTICS · refreshed {new Date(tick).toLocaleTimeString()}</label><h1>Admin dashboard</h1><p>Cards and charts update as authorized Firestore data changes.</p></header>{error && <p className="notice" role="alert">{error}</p>}<section className="adminMetrics">{cards.map(([label, value]) => <article className="panel" key={label}><small>{label}</small><strong>{value}</strong><i>● live</i></article>)}</section><section className="panel liveChart"><label>LAST 7 DAYS · SNAPSHOT-DRIVEN</label><h2>Users & gifts activity</h2><div className="chartBars">{metrics.daily.map((d) => { const max = Math.max(1, ...metrics.daily.flatMap((x) => [x.users, x.gifts])); return <div className="chartDay" key={d.label}><div className="bars"><span title={`${d.users} new users`} style={{ height: `${Math.max(3, d.users / max * 100)}%` }} /><i title={`${d.gifts} gifts`} style={{ height: `${Math.max(3, d.gifts / max * 100)}%` }} /></div><small>{d.label}</small></div>; })}</div><p className="muted">Revenue is derived from available wallet totals and gift transaction amounts; configure a trusted billing ledger for audited revenue.</p></section><button className="button outline" onClick={() => auth.currentUser?.getIdToken(true)}>Refresh authorization</button></div>;
}
