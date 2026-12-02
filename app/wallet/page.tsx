'use client';
import { useAuth } from '@/components/AuthProvider';
import { useWallet } from '@/hooks/useFirestoreRealtime';
export default function Wallet() {
 const { user } = useAuth(); const { data, loading, error } = useWallet(user?.uid || null);
 return <div className="wrap"><header className="pageHead"><label>YOUR BD077 BALANCE · REAL TIME</label><h1>Wallet</h1><p>Balance updates automatically when a trusted server records a transaction.</p></header><section className="walletCard"><label>◈ BD077 WALLET</label><small>Available balance</small><h2>{loading ? 'Loading…' : `৳ ${Number(data?.balance ?? data?.coins ?? 0).toLocaleString()}`}</h2><p>{user?.displayName || 'Guest'} <span className="right">{data ? 'LIVE' : 'Awaiting wallet record'}</span></p></section>{error && <p className="notice" role="alert">{error}</p>}<section className="panel" style={{marginTop:16}}><h2>Live transactions</h2><p>Wallet transaction history is synchronized through the gift transaction and wallet listeners. Balance changes must be written by a trusted server, never the browser.</p></section></div>;
}
