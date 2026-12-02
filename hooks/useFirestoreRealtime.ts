'use client';

import { useEffect, useState } from 'react';
import {
  collection, doc, limit, onSnapshot, orderBy, query, where,
  type DocumentData, type QueryConstraint,
} from 'firebase/firestore';
import { db, firebaseConfigured } from '@/lib/firebase';

export type LiveState<T> = { data: T; loading: boolean; error: string | null };
const messageOf = (error: unknown) => error instanceof Error ? error.message : 'Unable to load live data.';

/** Subscribe to a Firestore collection. Use only for collections authorized by the active user's rules. */
export function useLiveCollection<T extends DocumentData = DocumentData>(name: string, constraints: QueryConstraint[] = [], enabled = true): LiveState<(T & { id: string })[]> {
  const [state, setState] = useState<LiveState<(T & { id: string })[]>>({ data: [], loading: true, error: null });
  const constraintKey = JSON.stringify(constraints.map((c) => String(c)));
  useEffect(() => {
    if (!firebaseConfigured || !enabled) { setState({ data: [], loading: false, error: null }); return; }
    const q = query(collection(db, name), ...constraints);
    return onSnapshot(q, (snapshot) => setState({ data: snapshot.docs.map((item) => ({ id: item.id, ...item.data() } as T & { id: string })), loading: false, error: null }), (error) => setState((old) => ({ ...old, loading: false, error: messageOf(error) })));
    // constraintKey represents the query constraints; reconstructing the query object each render must not resubscribe.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [name, enabled, constraintKey, firebaseConfigured]);
  return state;
}

export function useLiveDocument<T extends DocumentData = DocumentData>(name: string, id: string | null, enabled = true): LiveState<(T & { id: string }) | null> {
  const [state, setState] = useState<LiveState<(T & { id: string }) | null>>({ data: null, loading: true, error: null });
  useEffect(() => {
    if (!firebaseConfigured || !enabled || !id) { setState({ data: null, loading: false, error: null }); return; }
    return onSnapshot(doc(db, name, id), (snapshot) => setState({ data: snapshot.exists() ? ({ id: snapshot.id, ...snapshot.data() } as T & { id: string }) : null, loading: false, error: null }), (error) => setState((old) => ({ ...old, loading: false, error: messageOf(error) })));
  }, [name, id, enabled]);
  return state;
}

export function useOnlineUsers() {
  const state = useLiveCollection('users');
  const now = Date.now();
  const onlineCount = state.data.filter((user) => user.online === true && typeof user.onlineUntil?.toMillis === 'function' && user.onlineUntil.toMillis() > now).length;
  return { ...state, onlineCount };
}

export function useRoomMembers(roomId: string | null) {
  const [state, setState] = useState<LiveState<(DocumentData & { id: string })[]>>({ data: [], loading: true, error: null });
  useEffect(() => {
    if (!firebaseConfigured || !roomId) { setState({ data: [], loading: false, error: null }); return; }
    return onSnapshot(collection(db, 'rooms', roomId, 'members'), (snapshot) => setState({ data: snapshot.docs.map((item) => ({ id: item.id, ...item.data() })), loading: false, error: null }), (error) => setState((old) => ({ ...old, loading: false, error: messageOf(error) })));
  }, [roomId]);
  return state;
}

export function useUserMessages(uid: string | null) {
  const [state, setState] = useState<LiveState<(DocumentData & { id: string })[]>>({ data: [], loading: true, error: null });
  useEffect(() => {
    if (!firebaseConfigured || !uid) { setState({ data: [], loading: false, error: null }); return; }
    const q = query(collection(db, 'messages'), where('participants', 'array-contains', uid), orderBy('createdAt', 'desc'), limit(100));
    return onSnapshot(q, (snapshot) => setState({ data: snapshot.docs.map((item) => ({ id: item.id, ...item.data() })), loading: false, error: null }), (error) => setState((old) => ({ ...old, loading: false, error: messageOf(error) })));
  }, [uid]);
  return state;
}

export function useWallet(uid: string | null) { return useLiveDocument('wallets', uid); }
export function useVip(uid: string | null) { return useLiveDocument('vip', uid); }
export function useFamily(familyId: string | null) { return useLiveDocument('families', familyId); }
export function useRankings(period = 'weekly', category = 'users') {
  const constraints = [where('period', '==', period), where('category', '==', category), orderBy('position', 'asc'), limit(100)];
  return useLiveCollection('rankings', constraints);
}
export function useGiftTransactions(uid: string | null) {
  const [state, setState] = useState<LiveState<(DocumentData & { id: string })[]>>({ data: [], loading: true, error: null });
  useEffect(() => {
    if (!firebaseConfigured || !uid) { setState({ data: [], loading: false, error: null }); return; }
    const q = query(collection(db, 'giftTransactions'), where('participantUids', 'array-contains', uid), orderBy('createdAt', 'desc'), limit(50));
    return onSnapshot(q, (snapshot) => setState({ data: snapshot.docs.map((item) => ({ id: item.id, ...item.data() })), loading: false, error: null }), (error) => setState((old) => ({ ...old, loading: false, error: messageOf(error) })));
  }, [uid]);
  return state;
}
export function useNotifications(uid: string | null) {
  const [state, setState] = useState<LiveState<(DocumentData & { id: string })[]>>({ data: [], loading: true, error: null });
  useEffect(() => {
    if (!firebaseConfigured || !uid) { setState({ data: [], loading: false, error: null }); return; }
    const q = query(collection(db, 'notifications'), where('recipientUid', '==', uid), orderBy('createdAt', 'desc'), limit(50));
    return onSnapshot(q, (snapshot) => setState({ data: snapshot.docs.map((item) => ({ id: item.id, ...item.data() })), loading: false, error: null }), (error) => setState((old) => ({ ...old, loading: false, error: messageOf(error) })));
  }, [uid]);
  return state;
}

export function useRealtimeCollectionCount(name: string, constraints: QueryConstraint[] = [], enabled = true) {
  const [state, setState] = useState({ count: 0, loading: true, error: null as string | null });
  const constraintKey = JSON.stringify(constraints.map((c) => String(c)));
  useEffect(() => {
    if (!firebaseConfigured || !enabled) { setState({ count: 0, loading: false, error: null }); return; }
    return onSnapshot(query(collection(db, name), ...constraints), (snapshot) => setState({ count: snapshot.size, loading: false, error: null }), (error) => setState((old) => ({ ...old, loading: false, error: messageOf(error) })));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [name, enabled, constraintKey]);
  return state;
}

export const liveQuery = (...constraints: QueryConstraint[]) => constraints;
