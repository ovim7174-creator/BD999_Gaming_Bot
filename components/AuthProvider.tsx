'use client';

import { useEffect, useState } from 'react';
import { createContext, useContext } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { onSnapshot, doc } from 'firebase/firestore';
import { auth, db, firebaseConfigured } from '@/lib/firebase';
import { PresenceTracker } from '@/components/PresenceTracker';
type AuthState = { user: User | null; loading: boolean };
const AuthContext = createContext<AuthState>({ user: null, loading: true });
export function AuthProvider({ children }: { children: React.ReactNode }) {
 const [state,setState]=useState<AuthState>({user:null,loading:true});
 useEffect(()=>{if(!firebaseConfigured){setState({user:null,loading:false});return}return onAuthStateChanged(auth,user=>setState({user,loading:false}))},[]);
 return <AuthContext.Provider value={state}><PresenceTracker/>{children}</AuthContext.Provider>;
}
export const useAuth=()=>useContext(AuthContext);
